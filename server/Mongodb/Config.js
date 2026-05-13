const mongoose = require("mongoose");
const uri =
  "mongodb://jareeshacherkot_db_user:jery@ac-aaxjtjl-shard-00-00.pcsyrsm.mongodb.net:27017,ac-aaxjtjl-shard-00-01.pcsyrsm.mongodb.net:27017,ac-aaxjtjl-shard-00-02.pcsyrsm.mongodb.net:27017/?ssl=true&replicaSet=atlas-11c4sl-shard-0&authSource=admin&appName=Cluster0";

const connection = async () => {
  try {
    const connect = await mongoose.connect(uri);
  
    
    console.log("database is working");
  } catch (error) {
    console.log("error occured", error);
  }
};


module.exports = connection;

