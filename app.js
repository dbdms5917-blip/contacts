const express = require('express');
const methodOverride = require('method-override');
const connectDB = require('./config/dbConnect');

const app = express();
const port = 3000;

connectDB();

app.set("view engine", "ejs");
app.set("views", "./views");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method')); // PUT, DELETE 요청 처리를 위해 추가

app.get('/', (req, res) => {
  res.redirect('/contacts'); // 첫 접속 시 바로 연락처 목록으로 이동
});

app.use("/contacts", require("./routes/contactRoutes"));

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});