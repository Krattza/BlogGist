import express from "express";
import bcrypt from "bcrypt";
import User from "../models/User.js";
import jwt from "jsonwebtoken";

const secretKey = process.env.SECRET_KEY;

export async function registerUser(req, res) {
  const { username, email, password } = req.body;
  try {
    if (!username || !password || !email) {
      return res.status(400).send("All fields are required");
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(409).send("User Already Exists");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      username,
      email,
      password: hashedPassword,
    });

    const token = jwt.sign({ id: newUser._id }, secretKey, {
      expiresIn: "7d",
    });

    res.cookie("accessToken", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
    });

    res.status(201).send('New User Created')

  } catch (e) {
    console.log(e);
    res.status(500).send("Database Error");
  }
}

export async function getUser(req, res) {
  const id = req.params.id;
  try {
    const existingUser = await User.findById(id);
    if (!existingUser) {
      res.status(404).send("No Such User Exists");
    }

    const token = jwt.sign(
      { id: existingUser._id },
      secretKey,
      { expiresIn: "7d" },
    );

    res.cookie("accessToken", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
    });


    res.status(200).json({
      id: existingUser._id,
      username: existingUser.username,
      email: existingUser.email,
    });
  } catch (e) {
    console.log(e);
    res.status(500).send("Server Error");
  }
}

export async function loginUser(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).send("All Fields Are required");
  }

  try {
    const existingUser = await User.findOne({ email: email });

    if (!existingUser) {
      return res.status(404).send("No Such User Exists");
    }

    const isMatch = await bcrypt.compare(password, existingUser.password);

    if (!isMatch) {
      return res.status(401).send("Incorrect password");

    }

    const token = jwt.sign(
      { id: existingUser.id, username: existingUser.username, email: existingUser.email },
      secretKey,
      { expiresIn: "7d" },
    );

    res.cookie("accessToken", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
    });

    res.status(200).json({ message: "User Logged In" });
  } catch (e) {
    console.log(e.response?.data);
    res.status(500).send("Internal Server Error");
  }
}

export async function getCurrentUser(req, res) {

  try {

    const token = req.cookies.accessToken

    if(!token) {
      return res.status(401).send('Not Authenticated')
    }

    const decoded = jwt.verify(token, secretKey)
    
    const userData = await User.findOne( {_id: decoded.id } )
  
    res.json({
      id: userData.id,
      username: userData.username,
      email: userData.email
    })

  } catch(e) {
      return res.status(401).send('Invalid Token')
  } 
}

export async function getAllUsers(req, res) {
  try {
    const users = await User.find().select('_id username email');

    res.status(200).json(users);

  } catch (err) {
    console.log(err);
    res.status(500).send("Server Error");
  }
}

export async function updateUser(req, res) {
  try {
    const { username, email } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      { username, email },
      { returnDocument: 'after' } 
    );

    if (!updatedUser) {
      return res.status(404).send("User not found");
    }

    res.json(updatedUser);

  } catch (err) {
    console.log(err);
    res.status(500).send("Server Error");
  }
}

export async function deleteUser(req, res) {
   console.log("DELETE HIT", req.params.id);
   
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);

    if (!deletedUser) {
      return res.status(404).send("User not found");
    }

    res.json({ message: "User deleted successfully" });

  } catch (err) {
    console.log(err);
    res.status(500).send("Server Error");
  }
}