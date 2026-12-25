import userModel from "../models/user.model.js";
import bcrypt from "bcryptjs";
import {
  createAcessToken,
  createRefreshToken,
  readRefreshToken,
} from "../utils/auth.utils.js";

export async function register(req, res) {
  const { name, email, password } = req.body;

  const isUserExists = await userModel.findOne({ email });

  if (isUserExists) {
    return res.status(400).json({
      message: "User already exists with this email address",
      errors: [
        {
          path: "email",
          msg: "User already exists with this email address.",
        },
      ],
    });
  }
  const user = await userModel.create({
    name,
    email,
    passwordHash: await bcrypt.hash(password, 12),
  });

  const accessToken = createAcessToken({
    userID: user._id,
    role: user.role,
  });
  const refreshToken = createRefreshToken({
    userID: user._id,
    role: user.role,
  });

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
  });
  user.refreshToken = refreshToken;
  await user.save();
  res.status(201).json({
    message: "User register successfully.",
    data: {
      user: {
        name: user.name,
        email: user.email,
        id: user._id,
      },
      accessToken,
    },
  });
}

export async function login(req, res) {
  const { email, password } = req.body;
  const user = await userModel.findOne({ email });
  if (!user) {
    return res.status(400).json({
      message: "Invalid email or password.",
    });
  }
  const isPasswordValid = bcrypt.compare(password, user.passwordHash);
  if (!isPasswordValid) {
    return res.status(400).json({
      message: "Invalid email or password.",
    });
  }
  const accessToken = createAcessToken({
    userID: user._id,
    role: user.role,
  });
  const refreshToken = createRefreshToken({
    userID: user._id,
    role: user.role,
  });

  await userModel.findOneAndUpdate(
    {
      email,
    },
    refreshToken,
  );
  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
  });
  res.status(200).json({
    message: "User login successfully.",
    data: {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
      accessToken,
    },
  });
}

export async function refresh(req, res) {
  const refreshToken = req.cookies.refreshToken;

  if (!refreshToken) {
    return res.status(401).json({
      message: "Refresh Token is required.",
    });
  }

  try {
    const decoded = readRefreshToken(refreshToken);
    const { userID, role } = decoded;
    const user = await userModel.findById(userID);
    if (refreshToken != user.refreshToken) {
      await userModel.findByIdAndUpdate(user._id, {
        refreshToken: null,
      });
      return res.status(401).json({
        message: "Refresh token mismatch. Please enter valid refresh token",
      });
    }

    const accessToken = createRefreshToken({
      userID,
      role,
    });

    const newRefreshToken = createRefreshToken({
      userID,
      role,
    });

    await userModel.findByIdAndUpdate(userID, {
      refreshToken: newRefreshToken,
    });

    res.cookie("refreshToken", newRefreshToken, {
      httpOnly: true,
    });

    res.status(201).json({
      message: "Token rotated successfully",
      data: {
        user: {
          name: user.name,
          email: user.email,
          id: user._id,
        },
        accessToken,
      },
    });
  } catch (error) {
    return res.status(500).json({
      message: "Invalid refresh token.",
    });
  }
}

export async function getMe(req, res) {
  const { userID, role } = req.user;

  const user = await userModel.findById(userID);
  if (!user) {
    return res.status(404).json({
      message: "User not found",
    });
  }
  res.status(200).json({
    message: "User data fetched successfully.",
    data: {
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
      },
    },
  });
}
