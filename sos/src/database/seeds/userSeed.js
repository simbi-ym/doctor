import User from "../models/user.js";
import bcrypt from 'bcrypt';

const seedUsers = async () =>
{
    try{
        const hashedPassword = await bcrypt.hash("password123", 10);
        await User.sync();
        const users = [
         { 
          FullName: "urbain umuhire",
        email: "urbain@gmail.com",
        phoneNumber: "+025079295287",
        gender: "Male",
        dateOfBirth: "2005-06-03",
        role: "doctor",
        status: "Active",
        bloodGroup: "O+",
        emergencyContactName: "Jane Doe",
        emergencyContactPhone: "+1555666777",
        insuranceProvider: "Blue Cross",
        insurancePolicyNumber: "BC123456789",
        knownAllergies: "none",
        currentMedications: "none",
        location: "123 Maple St, Springfield",
        createdAt: new Date(),
        updatedAt: new Date()
       
      },

      {
        
        FullName: "kelly umuhire",
        email: "kelly@gmail.com",
        phoneNumber: "+025079295287",
        gender: "Male",
        dateOfBirth: "2016-09-18",
        role: "patient",
        status: "Active",
        bloodGroup: "O+",
        emergencyContactName: "Jane Doe",
        emergencyContactPhone: "+1555666777",
        insuranceProvider: "Blue Cross",
        insurancePolicyNumber: "BC123456789",
        knownAllergies: "none",
        currentMedications: "none",
        location: "123 Maple St, Springfield",
        createdAt: new Date(),
        updatedAt: new Date()
      }

    ]
    await User.bulkCreate(users);
    console.log("Users seeded successfully.");
    process.exit(0);
    }
    catch(error){
        console.log("error when sending user:",error);
    }
};

seedUsers();
 
