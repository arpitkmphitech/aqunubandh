import { updateNewPrice } from "@/redux/slice/finance.slice";
import { useDispatch, useSelector } from "react-redux";

export const useFinance = () => {
  const dispatch = useDispatch();
  const { prices } = useSelector((state) => state.finance);
  const updatePrice = (values) => {
    dispatch(updateNewPrice(values));
  };
  return {
    prices,
    updatePrice,
  };
};
