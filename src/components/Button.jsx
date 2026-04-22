// import styled from "styled-components";


// const ButtonStyled = styled.button`
//   color: white;
//   font-size: 1em;
//   margin: 1em;
//   padding: 15px;
//   border: 2px solid grey;
//   border-radius: 10px;

//   &:hover,
//   &:focus {
//     background-color: white;
//     color: red;
//     border: 2px solid red;
//   }
// `;

import { ButtonStyled } from "./Button.styled.jsx";


export const Button = () => {


    return (
      <div>
        <ButtonStyled>click here</ButtonStyled>
      </div>
    );
}