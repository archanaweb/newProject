import styled from 'styled-components';
export const ProfileWrapper = styled.div`
  &.show {
    display: block;
    background: rgba(0, 0, 0, 0.41);
    overflow: hidden auto;
    z-index: 9999999;
  }

  .modal-content {
    .modal-header {
      padding: 10px 15px;

      .modal-title {
        line-height: 1.5;
        font-size: 17px;
        color: #333;
      }

      .close {
        padding: 2px 9px;
        margin: 0 0px 0;
        position: relative;
        top: -25px;
        left: 35px;
        z-index: 1;
        background-color: #fff;
        border-radius: 50px;
        opacity: 1;
      }
    }

    .modal-body {
      p {
        font-size: 13px;
        color: #000000;
        font-weight: 700;
      }

      .btn-blue {
        background: #1d76f9;
        color: #fff;
        padding: 4px 6px;
        font-size: 13px;
        border-radius: 2px;

        &:focus {
          outline: 0;
        }
      }

      .custom-control .custom-control-label {
        font-size: 12px;
        font-weight: 600;
        color: #282828;
        letter-spacing: 0.5px;
      }
    }
  }
`;
