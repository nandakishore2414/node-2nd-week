import Category from "../models/categorySchema.js";
import Product from "../models/productSchema.js"
import Admin from "../models/adminSchema.js"


export async function adminLogin(req, res) {
  try {
    const { email, password } = req.body;
    
    const emailValidation = await Admin.findOne({email});

    if (!emailValidation)
      return res.status(400).json({ message: "invalid email or password" });

    const passwordValidation = await Admin.findOne({password});
    if (!passwordValidation)
      return res.status(400).json({ message: "invalid email or password" });

    req.session.admin = email;
    console.log(req.session.admin);
    
    res.json({
      message: "Login successful",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}


//getting all products
export async function getAllProducts(req,res) {
 try {
  const products = await Product.find()
  res.json(products)
 } catch (error) {
  console.log(error);
 }
}


//creating product
export async function createProduct(req, res) {
  try {
    const { name, price } = req.body;

    if (!name || !price) {
      return res.status(400).json({
        success: false,
        message: "Name and price are required."
      });
    }

     //Create product
    const product = await Product.create({ name, price });
    return res.status(201).json({
      success: true,
      message: "Product created successfully.",
      data: product
    });

  } catch (error) {
    console.error("Create Product Error:", error);
  }
}


//update product
export async function updateProduct(req,res) {
 try {
  const updated = await Product.findByIdAndUpdate(req.params.id,req.body,{new:true})
  res.json(updated)
 } catch (error) {
  console.log(error);
  
 }
}


//delete product
export async function deleteProduct(req,res) {
 try {
  await Product.findByIdAndDelete(req.params.id)
  res.json({message:"Product deleted"})
 } catch (error) {
  console.log(error);
 }
}


export async function getCategory(req,res) {
  const category = await Category.find()
  return res.status(200).json({categorys:category})
}

//create category
export async function createCategory(req,res){
try {
  const name = req.body;
  const newCategory =await Category.create(name)
  res.send(200).json({added:newCategory}) 
} catch (error) {
  console.log(error);
}
}

//update category
export async function updateCategory(req,res) {
try {
  const update =  await Category.findByIdAndUpdate(req.params.id,req.body)
  res.send({updatedCategory:update})
} catch (error) {
  console.log(error);
}  
}

//delete category
export async function deleteCategory(req,res) {
  try {
    await Category.findByIdAndDelete(req.params.id)
  res.send({message:"category deleted"})
  } catch (error) {
    console.log(error);
  }
}