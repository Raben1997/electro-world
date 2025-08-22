import clientPromise from "@/lib/mongodb";

// GET: Fetch all products
export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("electro-world");
    const products = db.collection("products");

    const allProducts = await products.find({}).toArray();

    return new Response(JSON.stringify(allProducts), { status: 200 });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: "Server error" }), { status: 500 });
  }
}

// POST: Add new product
export async function POST(req) {
  try {
    const body = await req.json();

    const client = await clientPromise;
    const db = client.db("electro-world");
    const products = db.collection("products");

    const existing = await products.findOne({ title: body.title });
    if (existing) {
      return new Response(JSON.stringify({ error: "Product already exists" }), { status: 400 });
    }

    const result = await products.insertOne(body);
    const insertedProduct = await products.findOne({ _id: result.insertedId });

    return new Response(JSON.stringify(insertedProduct), { status: 201 });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: "Server error" }), { status: 500 });
  }
}
