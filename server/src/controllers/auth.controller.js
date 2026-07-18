const authValidation = require("../validations/auth.validation");
const authService = require("../services/auth.service");

const signUp = async (req, res, next) => {
  try {
    const signUpRequest = req.body;

    authValidation.signUp(signUpRequest);

    const result = await authService.signUp(signUpRequest);

    return res.status(201).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const signIn = async (req, res, next) => {
  try {
    const signInRequest = req.body;

    authValidation.signIn(signInRequest);

    const result = await authService.signIn(signInRequest);

    return res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { signIn, signUp };
