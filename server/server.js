import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

app.post("/generate",(req,res)=>{

const ingredients = req.body.ingredients;

const recipe = `Recipe using ${ingredients}

1. Prepare the ingredients
2. Heat a pan with oil
3. Cook ingredients for 10 minutes
4. Add spices and mix well
5. Serve hot and enjoy`;

res.json({recipe});

});

app.listen(5000,()=>{
console.log("Server running on port 5000");
});
