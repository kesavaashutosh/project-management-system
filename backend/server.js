import "dotenv/config";
import app from "./app.js";

const PORT = process.env.PORT || 5000;
console.log("JWT SECRET EXISTS:", !!process.env.JWT_SECRET);
console.log("JWT SECRET LENGTH:", process.env.JWT_SECRET?.length);

app.listen(PORT, () => {
    console.log(`TaskFlow server running on port ${PORT}`);
});