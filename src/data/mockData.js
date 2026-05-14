export const USERS = [
 {
   id: "u1",
   phone: "9652628910",
   otp: "12345",
   name: "Jayasree Sandra",
   email: "jayasreenaidu2000@gmail.com",
   plan: "Premium",
   location: "Dubai, UAE",
   avatar: "JS",
 },
];
export const CARDS = [
 {
   id: "c1",
   number: "4532 •••• •••• 8921",
   holder: "Jayasree Sandra",
   expiry: "09/27",
   balance: 12450.80,
   type: "VISA",
   colors: ["#0D1B2A", "#162435"],
   accent: "#00E5C3",
 },
 {
   id: "c2",
   number: "5412 •••• •••• 3301",
   holder: "Jayasree Sandra",
   expiry: "03/26",
   balance: 3820.50,
   type: "MASTERCARD",
   colors: ["#1A0533", "#2D0F5E"],
   accent: "#A78BFA",
 },
];
export const TRANSACTIONS = [
 { id:"t1",  name:"Netflix",          category:"Entertainment", amount:-14.99,  date:"Today, 11:30 AM",    icon:"🎬", status:"completed" },
 { id:"t2",  name:"Salary Credit",    category:"Income",        amount:5800.00, date:"Today, 09:00 AM",    icon:"💼", status:"completed" },
 { id:"t3",  name:"Amazon",           category:"Shopping",      amount:-89.50,  date:"Yesterday, 3:45 PM", icon:"📦", status:"completed" },
 { id:"t4",  name:"Starbucks",        category:"Food",          amount:-6.75,   date:"Yesterday, 8:12 AM", icon:"☕", status:"completed" },
 { id:"t5",  name:"Transfer to Sara", category:"Transfer",      amount:-250.00, date:"May 3, 2:00 PM",     icon:"👤", status:"pending"   },
 { id:"t6",  name:"Freelance",        category:"Income",        amount:1200.00, date:"May 2, 6:00 PM",     icon:"💻", status:"completed" },
 { id:"t7",  name:"Noon.com",         category:"Shopping",      amount:-134.00, date:"May 1, 1:20 PM",     icon:"🛍", status:"completed"  },
 { id:"t8",  name:"DEWA Bill",        category:"Bills",         amount:-220.00, date:"Apr 30",             icon:"⚡", status:"completed" },
 { id:"t9",  name:"Uber",             category:"Travel",        amount:-32.50,  date:"Apr 29",             icon:"🚗", status:"completed" },
 { id:"t10", name:"Careem",           category:"Travel",        amount:-18.00,  date:"Apr 28",             icon:"🚕", status:"completed" },
 { id:"t11", name:"Talabat",          category:"Food",          amount:-45.00,  date:"Apr 27",             icon:"🍕", status:"completed" },
 { id:"t12", name:"Emirates Loan",    category:"Bills",         amount:-500.00, date:"Apr 25",             icon:"🏦", status:"completed" },
];
export const CASHFLOW = [
 { month:"Nov", income:4200, expense:2800 },
 { month:"Dec", income:4800, expense:3200 },
 { month:"Jan", income:4500, expense:2600 },
 { month:"Feb", income:5200, expense:3100 },
 { month:"Mar", income:4900, expense:2900 },
 { month:"Apr", income:5800, expense:3400 },
];
export const WEEKLY = [
 { day:"Mon", spend:340 },
 { day:"Tue", spend:180 },
 { day:"Wed", spend:520 },
 { day:"Thu", spend:290 },
 { day:"Fri", spend:670 },
 { day:"Sat", spend:410 },
 { day:"Sun", spend:150 },
];
export const CATEGORIES = [
 { name:"Food & Drink",  value:32, color:"#00E5C3", amount:1088 },
 { name:"Shopping",      value:22, color:"#FB923C", amount:748  },
 { name:"Travel",        value:20, color:"#38BDF8", amount:680  },
 { name:"Bills",         value:18, color:"#A78BFA", amount:612  },
 { name:"Entertainment", value:8,  color:"#F472B6", amount:272  },
];
export const NOTIFICATIONS = [
 { id:"n1", type:"success", title:"Payment Received", msg:"AED 5,800 salary credited to your account",        time:"2 min ago",  read:false, icon:"💰" },
 { id:"n2", type:"warning", title:"Unusual Activity", msg:"Large transaction of AED 250 flagged for review",  time:"1 hr ago",   read:false, icon:"⚠️" },
 { id:"n3", type:"info",    title:"Statement Ready",  msg:"Your April 2025 statement is now available",       time:"3 hrs ago",  read:true,  icon:"📄" },
 { id:"n4", type:"success", title:"KYC Approved",     msg:"Your identity verification was successful",        time:"1 day ago",  read:true,  icon:"✅" },
 { id:"n5", type:"info",    title:"New Feature",      msg:"International transfers now in 50+ currencies",    time:"2 days ago", read:true,  icon:"🌍" },
];
export const CONTACTS = [
 { name:"Sara A.",  avatar:"SA", color:"#00E5C3" },
 { name:"Mohammed", avatar:"MK", color:"#38BDF8" },
 { name:"Priya K.", avatar:"PK", color:"#A78BFA" },
 { name:"Rahul M.", avatar:"RM", color:"#FB923C" },
];