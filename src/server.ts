import express from "express";
import cors from "cors";
import routes from "./routes/routes";

const app = express();
const port = 3333;

app.use(cors());
app.use(express.json());
app.use(routes);

app.get("/", (req, res) => {
    res.status(200).json({ success: true, msg: "Back-end Nikel!" });
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}...`);
});
