export const API = {
  AUTH: {
    LOGIN: "/login",
    VERIFY_OTP: "/verifyOTP",
    FORGOT_PASSWORD: "/forgotPassword",
    RESET_PASSWORD: "/resetPassword",
  },
  USER: {
    GET_USER_LIST: "/user/getUserList",
    GET_USER_DETAILS: "/user/getUserDetails",
  },
  FARM: {
    GET_FARM_LIST: "/user/getFarmList",
    GET_FARM_DETAILS: "/user/getFarmDetails",
  },
  FINANCE: {
    GET_FINANCE_LIST: "/finance/getFinanceList",
    UPDATE_FINANCE_DATA: "/finance/updateFinanceData",
  },
  GENETIC_LINE: {
    GET_GENETIC_LINE_LIST: "/geneticLine/getGeneticLineList",
    CREATE_GENETIC_LINE: "/geneticLine/createGeneticLine",
    UPDATE_GENETIC_LINE: "/geneticLine/updateGeneticLine",
    DELETE_GENETIC_LINE: "/geneticLine/deleteGeneticLine",
  },
};
