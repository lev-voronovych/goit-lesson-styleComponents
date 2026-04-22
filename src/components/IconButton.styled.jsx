import styled from "styled-components";

const getSize = (props) => props.size ;

export const IconButton = styled.button`
  margin: 0;
  padding: 4px;
  width: 200px;
  height: ${getSize};
  border-radius: 4px;
`;
