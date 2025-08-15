import React, { useState } from "react";
import styled, { ThemeProvider } from "styled-components";
import { theme } from "./props/Theme";
import DefaultLout from "./components/layout/DefaultLout";

const StyledDiv = styled.div`
  width: 100%;
  height: 100%;
  background-color: #100e17;
`;

const StyledWrapper = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: ${(props) => props.theme.color.textMain};
  font-family: ${(props) => props.theme.typography.fontFamily};
`;

const Calendar = () => {
  const [date, setDate] = useState("");

  return (
    <ThemeProvider theme={theme}>
      <StyledDiv>
        <DefaultLout>
          <StyledWrapper>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
            {date && <p>Selected date: {date}</p>}
          </StyledWrapper>
        </DefaultLout>
      </StyledDiv>
    </ThemeProvider>
  );
};

export default Calendar;
