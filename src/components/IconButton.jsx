import { IconButton as StyledIconButton } from "./IconButton.styled";

export const IconButton = ({ children, size }) => {
  return <StyledIconButton size={size}>{children}</StyledIconButton>;
};
