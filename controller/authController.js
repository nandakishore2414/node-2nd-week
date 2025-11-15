
import User from "../models/userSchema.js";
import * as adminHelper from "../middleware/adminAuth.js";
import Cart from "../models/cartSchema.js"
import Order from "../models/orderSchema.js";

export async function register(req, res) {
 
  try {
    const { name, email, password } = req.body;
    
    const exist = await User.findOne({ email });

    if (exist) return res.status(400).json({ message: "email already exist" });

    const hash = await adminHelper.hashPassword(password);
    const user = new User({ name, email, password:hash });
    await user.save();

    req.session.userId = user._id;
    req.session.role = user.role;

    res.status(201).json({ message: "registration success" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export async function userLogin(req, res) {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user)
      return res.status(400).json({ message: "invalid email or password" });

    const passwordValidation = await adminHelper.verifyPassword(password,user.password);
    if (!passwordValidation)
      return res.status(400).json({ message: "invalid email or password" });

    req.session.user = user.email;
    req.session.userId = user._id;
    console.log(req.session);
    
    res.json({
      message: "Login successful",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export async function logout(req, res) {
  req.session.destroy();
  res.json({ message: "Logged out successfully" });
}


export async function addToCart(req,res) {
try {
  const productId = req.body.productId;
    const quantity = Number(req.body.quantity) || 1;
  
  const userId = req.session.userId;
  if (!userId){
    return res.status(401).json({mesage:"you have to login"})
  }
  let cart = await Cart.findOne({userId})

  //if cart not created
  if(!cart) {
   cart = await Cart.create({userId,items:[{productId,quantity}]})
  }

  //if  product already exist
  const item = cart.items.find(i => i.productId.toString() === productId);

  if (item){
    item.quantity += quantity
  }else{
    cart.items.push({productId,quantity})
  }

  await cart.save()
res.status(201).json({ message: "Added to cart" });

} catch (error) {
  console.log(error)
}  
}

//get cart
export async function getCart (req, res)  {
  try {
    const userId = req.session.userId;

    const cart = await Cart.findOne({ userId }).populate("items.productId");

    res.json(cart || { items: [] });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

//update 
export const updateQuantity = async (req, res) => {
  try {
    const productId = req.params.id;
    
    const quantity = Number(req.body.quantity)
    if (isNaN(quantity)) quantity = 1;

    const userId = req.session.userId;
    
    const cart = await Cart.findOne({ userId });
    if (!cart) return res.json({ message: "Cart not found" });

    const item = cart.items.find(i => i.productId.toString() === productId);
  
    if (!item) return res.json({ message: "Product not in cart" });

    item.quantity = quantity;
    await cart.save();

    res.json({ message: "Quantity updated", cart });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
export const removeFromCart = async (req, res) => {
  try {
    const productId = req.params.productId; 
    const userId = req.session.userId;

    const cart = await Cart.findOne({ userId });
    if (!cart) return res.json({ message: "Cart empty" });

    cart.items = cart.items.filter(
      (item) => item.productId.toString() !== productId
    );

    await cart.save();
    res.json({ message: "Removed from cart", cart });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



export async function createOrder(req,res) {
  try {
  const userId = req.session.userId;
  const cart = await Cart.findOne({userId}).populate('items.productId');
  if (!cart || cart.items.length === 0) {
    return res.status(400).json({message:"cart is empty"}) 
  }
  const newOrder = await Order.create({
    user:userId,
    items:cart.items,
    totalAmount:cart.totalAmount,
  });

   await newOrder.save();


    res.status(200).json({ message: "order success", details: newOrder });
  } catch (error) {
    console.log(error);
    
  }
}


export async function getUserOrders(req,res) {
    try {
        const userId = req.session.userId;
        const orders = await Order.find({userId}).populate('items.productId')
        res.status(200).json(orders); 
    } catch (error) {
        console.log(error);
    }
}

export async function cancelOrder(req,res) {
    try {
        const orderId = req.params.id;
        const userid = req.session.userId;
        const order = await Order.findOne({ _id: orderId, user: userid })
        if (!order) {
            res.status(404).json({ message: "order not found" });
        }

        res.status(200).json({msg:'cancelled'})
    } catch (error) {
        console.log(error);
    }
}

