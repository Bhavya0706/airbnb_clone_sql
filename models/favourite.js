const db = require('../utils/database')




module.exports = class FAVOURITES{
    
       static add_favourites(homeid){

       return db.execute(`INSERT INTO favourites (id)
SELECT ?
WHERE NOT EXISTS (
    SELECT 1 FROM favourites WHERE id = ?
);
` , [homeid ,homeid]);
 }
        
        static get_favourites(){
           return db.execute(`SELECT *
FROM homes
WHERE id IN (SELECT id FROM favourites);
`)}

            
          static delete_by_id(id , callback){
         return db.execute('DELETE FROM favourites WHERE id=?' , [id]);
                }
}