
import User from "../database/models/user.js";
import user from "../database/models/user.js";
import bcrypt from 'bcrypt';  


//1.GET ALL USER
 /**
 * @swagger
 * /api/getAllUser:
 *   get:
 *     summary: Get all users
 *     responses:
 *       200:
 *         description: Success
 */
router.get("api/getAllUser", getAllUser);
export const getAllUser = async (req, res) => { 
    try {
        const users = await user.findAll();
        res.status(200).json(users);
        console.log("All users",users);
    } catch(error){
        req.status(500).json({error:"failed to retrieve users"});

    }
};

//2. GET A SINGLE USER

export const singleUser = async (req,res) =>{
    try{
        const user = await user.findOne({where:{id: req.params.id}});
        if (user){
            res.status(200).json(user);
            console.log("user found sucessfully");
        }else{
            res.status(404).json(user);
            console.log("user not found");
        }
    }catch(error){
        req.status(500).json({error:"failed to retrieve user"});
    }
}


// 3.CREATE USER

export const createUser= async(req,res)=>{
     try{
            const{password,...useData}=req.body;
            const hashedPassword=await bcrypt.hash(password,10);
            const newUser=await User.create({
                ...useData,
                password:hashedPassword
            });
            res.status(201).json(newUser);

        }catch(error){
            res.status(500).json({error:error.message})

        }
    }


// 4. UPDATE USER
 export const updateUser = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id);

        if (!user) {
            return res.status(404).json({ message: "User not found!,we can'nt update someone who isnot in the system" });
        }

        const { password, ...userData } = req.body;

        await user.update(userData);

        res.status(200).json({
            message: "User updated successfully!",
            user: user
        });

    } catch (error) {
        res.status(500).json({ error: "Failed to update user" });
    }
};

// 5. DELETE USER
export const deleteUser = async (req, res) => {
    try {
        const delUser = await User.findByPk(req.params.id);
            if(!delUser){
                return res.status(404).json("user not found");
            }

        await User.destroy({ where: { id: req.params.id } });
        res.status(200).json({ message: "User deleted!" });

        
    } catch (error) {
        res.status(500).json({ error: "Delete failed" });
    }
};

            