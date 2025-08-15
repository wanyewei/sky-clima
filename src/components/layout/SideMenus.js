import React from "react";
import styled from "styled-components";
import { NavLink } from "react-router-dom";
import { ReactComponent as HomeIcon } from "../../images/Home.svg";
import { ReactComponent as DateIcon } from "../../images/Date.svg";

const StyledWrapper = styled.div`
  flex: 0 0 4.5rem;
  position: fixed;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  height: 100vh;
  width: 4.5rem;
  padding-top: 1.5rem;
  /* z-index: 1; */
  background-color: ${(props) => props.theme.color.backgroundSurface};
  gap: 1.5rem;

  svg {
    width: 2.25rem;
    height: 2.25rem;
  }

  @media (max-width: 996px) {
    position: fixed;
    bottom: 0;
    flex-direction: row;
    display: flex;
    justify-content: center;
    width: 100vw;
    height: 3rem;
    padding-top: 1rem;
    z-index: 1;
    gap: 2rem;
    svg {
      width: 1.458rem;
      height: 1.458rem;
    }
  }
`;

const StyledLink = styled(NavLink)`
  color: inherit;
`;

const SideMenus = () => {
  return (
    <StyledWrapper>
      <StyledLink to="/home">
        <HomeIcon />
      </StyledLink>
      <StyledLink to="/calendar">
        <DateIcon />
      </StyledLink>
    </StyledWrapper>
  );
};

export default SideMenus;
