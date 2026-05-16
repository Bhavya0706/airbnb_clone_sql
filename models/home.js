const db = require('../utils/database');


module.exports = class HOME{
   
        constructor(housename , price , location , photo , ratings ,description , id){
          
            this.housename = housename;
            this.price = price;
            this.location = location;
            this.photo = photo;
            this.ratings = ratings;
            this.description = description;
            this.id = id;

        }
        save(){
            if(this.id){
                return db.execute('UPDATE homes SET housename=? , price=? , location=? , photo=? , ratings=? , description=? WHERE id=?',
                    [this.housename,this.price,this.location,this.photo,this.ratings,this.description,this.id]
                )
            }else{

                return db.execute('INSERT INTO homes (housename , price , location , photo , ratings , description) values(?,?,?,?,?,?)',
                    [this.housename,this.price,this.location,this.photo,this.ratings,this.description,]
                )
            }
          
        }

        static fatchall(){
            return db.execute('SELECT * FROM homes'); 
        }
        static find_by_id(homeid){
            return db.execute('SELECT * FROM homes WHERE id=?' , [homeid])
             
        }
        static delete_by_id(homeid){
            return db.execute('DELETE FROM homes WHERE id=?' , [homeid])
          
        }

}