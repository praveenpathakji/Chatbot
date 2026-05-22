// import Transaction from "../models/Transaction.js"
// import Stripe from 'stripe'

// const plans = [
//     {
//         _id: "basic",
//         name: "Basic",
//         price: 10,
//         credits: 100,
//         features: ['100 text generations', '50 image generations', 'Standard support', 'Access to basic models']
//     },
//     {
//         _id: "pro",
//         name: "Pro",
//         price: 20,
//         credits: 500,
//         features: ['500 text generations', '200 image generations', 'Priority support', 'Access to pro models', 'Faster response time']
//     },
//     {
//         _id: "premium",
//         name: "Premium",
//         price: 30,
//         credits: 1000,
//         features: ['1000 text generations', '500 image generations', '24/7 VIP support', 'Access to premium models', 'Dedicated account manager']
//     }
// ]

// // API Controller for getting all plans
// export const getPlans = async (req, res) => {
//     try {
//         res.json({success: true, plans})
//     } catch (error) {
//         res.json({success: false, message: error.message})
//     }
// }

// const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

// // API Controller for purchasing a plan
// export const purchasePlan = async (req, res) =>{
//     try {
//         const { planId } = req.body
//         const userId = req.user._id
//         const plan = plans.find(plan => plan._id === planId)

//         if(!plan){
//             return res.json({success: false, message: "Invalid plan"})
//         }

//          // Create new Transaction
//          const transaction = await Transaction.create({
//             userId: userId,
//             planId: plan._id,
//             amount: plan.price,
//             credits: plan.credits,
//             isPaid: false
//          })

//          const {origin} = req.headers;

//          const session = await stripe.checkout.sessions.create({
//             line_items: [
//                 {
//                 price_data: {
//                     currency: "usd",
//                     unit_amount: plan.price * 100,
//                     product_data: {
//                         name: plan.name
//                     }
//                 },
//                 quantity: 1,
//                 },
//             ],
//             mode: 'payment',
//             success_url: `${origin}/loading`,
//             cancel_url: `${origin}`,
//             metadata: {transactionId: transaction._id.toString(), appId: 'quickgpt'},
//             expires_at: Math.floor(Date.now() / 1000) + 30 * 60, // Expires in 30 minutes
//             });

//             res.json({success: true, url: session.url})

//     } catch (error) {
//         res.json({success: false, message: error.message})
//     }
// }

import Transaction from "../models/Transaction.js"
import userModel from "../models/user.js" // Ensure you import your User model
// import Stripe from 'stripe' // Commented out for now

const plans = [
    {
        _id: "basic",
        name: "Basic",
        price: 10,
        credits: 100,
        features: ['100 text generations', '50 image generations', 'Standard support', 'Access to basic models']
    },
    {
        _id: "pro",
        name: "Pro",
        price: 20,
        credits: 500,
        features: ['500 text generations', '200 image generations', 'Priority support', 'Access to pro models', 'Faster response time']
    },
    {
        _id: "premium",
        name: "Premium",
        price: 30,
        credits: 1000,
        features: ['1000 text generations', '500 image generations', '24/7 VIP support', 'Access to premium models', 'Dedicated account manager']
    }
]

export const getPlans = async (req, res) => {
    try {
        res.json({ success: true, plans })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

// const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

export const purchasePlan = async (req, res) => {
    try {
        const { planId } = req.body
        const userId = req.user._id // Assuming middleware provides req.user
        const plan = plans.find(plan => plan._id === planId)

        if (!plan) {
            return res.json({ success: false, message: "Invalid plan" })
        }

        // 1. Create the Transaction as 'Paid' immediately for testing
        const transaction = await Transaction.create({
            userId: userId,
            planId: plan._id,
            amount: plan.price,
            credits: plan.credits,
            isPaid: true // Set to true for mock testing
        })

        // 2. Update the User's Credit Balance
        const userData = await userModel.findById(userId)
        const newCreditBalance = (userData.creditBalance || 0) + plan.credits
        
        await userModel.findByIdAndUpdate(userId, { creditBalance: newCreditBalance })

        // 3. Return success without Stripe redirect
        res.json({ 
            success: true, 
            message: "Mock Payment Successful! Credits added.",
            newBalance: newCreditBalance 
        })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}