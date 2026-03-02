import clientPromise from "@/lib/mongodb";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  try {
    const client = await clientPromise;
    const db = client.db("Sweet_Delights"); // 👉 your database name
    const collection = db.collection("contacts");

    const { name, email, mobile, message } = req.body;

    if (!name || !email || !mobile || !message) {
      return res.status(400).json({ message: "All fields required" });
    }

    const result = await collection.insertOne({
      name,
      email,
      mobile,
      message, 
      createdAt: new Date(),
    });

    return res.status(201).json({
      message: "Contact saved successfully ✅",
      id: result.insertedId,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
}