const express = require('express');
const app = express();
app.use(express.json());
const userRoutes = require('./routers/userRouter.js');
app.use('/api/users', userRoutes);
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server ishga tushdi: http://localhost:${PORT}`);
});