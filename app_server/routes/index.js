const express=require('express');
const router=express.Router();
const ctrlMain=require('../controllers/main');
/*get homepage.*/
router.get('/',ctrlMain.index);
module.exports=router;
