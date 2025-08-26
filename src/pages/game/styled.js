import styled from "styled-components";

export const GameContainer = styled.div`
  padding: 10px 0px;
  .title_list_card{
    display: flex;
    padding-left: 10px;
    margin-bottom: 10px;
    font-size: 32px;
  }
  .card_search{
    display: flex;
    width: 100%;
    max-width: 300px;
    padding: 10px 15px;
    margin-left: 10px;
    margin-bottom: 15px;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-family: inherit;
    font-size: 16px;
    color: #ddd;
    background: #000;
    transition: all 0.3s ease;
    &::placeholder {
      color: #999;
    }
    &:focus {
      outline: none;
      border-color: #ddd;
      background: #000;
      box-shadow: 0 0 0 5px rgba(59, 130, 246, 0.2);
    }
  }
  .start_list_card{
    border: 1px solid #333;
    margin-bottom: 20px;
  }
  .end_list_card{
    width: 100%;
    display: flex;
    align-items: center;
    margin-top: 20px;
    text-align: center;
    font-size: 20px;
    &::before,
    &::after {
      content: "";
      flex: 1;
      border-bottom: 2px solid #555;
    }
    &::before {
      margin-right: 10px;
    }
    &::after {
      margin-left: 10px;
    }
  }
`;
