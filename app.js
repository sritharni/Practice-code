// class User{
//     constructor(name, age){
//         this.name = name;
//         this.age = age;
//     }

const { response } = require("express");
const JWT = require("jsonwebtoken");

app.post('/login', async(req,res)=>{
  try{
    const {email,password} = req.body;
    const user = await User.findOne({email:emailID});
    if(!user){
      throw new Error("User Not Found")
    }
    const isPasswordValid = await bcrypt.compare(passworduser.password);
    if(!isPasswordValid){
      const token = await JWT.sign({})

      res.cookie("token", "dsfguuaysfgiuwjfhbkjwdnbkjwfeuhiujhekjcbdkjgchdgcjvbddwsfcdbfhjw");
      res.send("Login Successful");
    }
  }
  catch{

  }
})


//     getName() {
//         return this.name;
//     }

//     getAge() {
//         return this.age;
//     }

//     setName(name) {
//         this.name = name.toUpperCase();
//     }

//     setAge(age) {
//         this.age = age;
//     }

// }

// let student1 = new User();
// student1.setName("alice");
// student1.name = "alice";
// console.log(student1.name);
// console.log(student1.getName());


fetch('https://dogapi.dog/api/v2/breeds?page%5Bnumber%5D=1&page%5Bsize%5D=20')
  .then(response => response.json())
  .then(data => {
    const dogNames = data.data.map(breed => breed.attributes.name);
    console.log(dogNames);
  })
  .catch(error => console.error('Error:', error));




fetch('https://dogapi.dog/api/v2/breeds?page%5Bnumber%5D=1&page%5Bsize%5D=20')
.then(response=>response.json())
.then(data => {
    const dognames = data.data.map(breed=>breed.attributes.name)
    console.log(dognames);
})
.catch(error=>console.error("error",error));


fetch('https://dogapi.dog/api/v2/breeds?page%5Bnumber%5D=1&page%5Bsize%5D=20')
.then(response=>response.json());
.then(data=>{
    const dognames = data
})


