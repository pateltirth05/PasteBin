import "dotenv/config";
import mongoose from "mongoose";

beforeAll(async () => {
    const testURI = process.env.MONGO_TEST_URI;

    if (!testURI || !testURI.includes("/pastebin_test")) {
        throw new Error("Invalid test database connection string");
    }

    await mongoose.connect(testURI);
});

afterEach(async () => {
    const collections = mongoose.connection.collections;

    for (const key in collections) {
        await collections[key].deleteMany({});
    }
});

afterAll(async () => {
    await mongoose.disconnect();
});