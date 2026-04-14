import User from "../database/models/user.js";
import user from "../database/models/user.js";
import bcrypt from 'bcrypt';  


//1.GET ALL USER

export const getAllUser = async (req, res) => { 
    try {
        const users = await User.findAll();
        res.status(200).json(users);
        console.log("All users",users);
    } catch(error){
        console.error("Error fetching users:", error);
        res.status(500).json({error:"failed to retrieve users", details: error.message});

    }
};

//2. GET A SINGLE USER

export const singleUser = async (req,res) =>{
    try{
        const foundUser = await User.findOne({where:{id: req.params.id}});
        if (foundUser){
            res.status(200).json(foundUser);
            console.log("user found sucessfully");
        }else{
            res.status(404).json(foundUser);
            console.log("user not found");
        }
    }catch(error){
        res.status(500).json({error:"failed to retrieve user"});
    }
}


// 3.CREATE USER

export const createUser= async(req,res)=>{
     try{
            const{password, username, fullName, ...userData}=req.body;
            const name = username || fullName;
            if (!name) {
                return res.status(400).json({ error: 'Full name is required' });
            }
            const hashedPassword=await bcrypt.hash(password,10);
            const newUser=await User.create({
                ...userData,
                FullName: name,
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

            