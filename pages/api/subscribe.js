import clientPromise from "../../lib/mongodb";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    const client = await clientPromise;
    const db = client.db("Sweet_Delights"); // DB name
    const collection = db.collection("subscribers");
    const collection2 = db.collection("contacts");

    await collection.insertOne({
      email,
      createdAt: new Date(),
    });

    
    const result = await collection2.insertOne({
      name,
      email,
      mobile,
      message,
      createdAt: new Date(),
    });

    

    return res.status(200).json({ message: "Subscribed successfully" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
}