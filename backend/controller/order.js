const stripe = require('../config/stripe')
const User = require('../models/user');

const payment = async (req, res) => {
  try {
    const { cartItems} = req.body;
    const userId = req.user._id || req.user; // make sure req.user is populated

    // console.log("cartItems", cartItems);

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const session = await stripe.checkout.sessions.create({
     submit_type: 'pay',
      mode: 'payment',
      payment_method_types: ['card'],
      billing_address_collection: 'auto',
      line_items: cartItems.map((item) => ({
        price_data: {
          currency: "inr",
          product_data: {
            name: item.productId.productName,
            images: item.productId.productImage.url,
            metadata: {
              productId: item.productId._id,
            },
          },
          unit_amount: item.productId.sellingPrice * 100, // Stripe takes amount in cents
        },
        adjustable_quantity: {
          enabled: true, // or false if not adjustable
          minimum: 1,
        },
        quantity: item.quantity,
      })),
      success_url: `${process.env.CLIENT_URL}/success`,
      cancel_url: `${process.env.CLIENT_URL}/cancel`,
      customer_email: req.body.email,
    });

      // const session = await stripe.checkout.sessions.create(params);


    return res.json({
      success: true,
      data:session,
      message:"ok",
    });

  } catch (error) {
    console.error("Payment error:", error);
    return res.status(500).json({
      error: error.message,
      message: "Internal Server Error",
      success: false,
    });
  }
};

const webHook = async(req, res)=>{
  try{

  }catch(error){
    return res.status(500).json({
       success:false,
       message:"Intrnal Server Error",
       error:error.message,
    })
  }
}


module.exports = {
  payment
};

