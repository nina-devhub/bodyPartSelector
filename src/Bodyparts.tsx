import { useState } from "react";

import BodySvg from "./svg/BodySvg";
import BodyBackSvg from "./svg/BodyBackSvg";
import LeftHandSvg from "./svg/LeftHandSvg";
import LeftHandBackSvg from "./svg/LeftHandBack";
import RightHandSvg from "./svg/RightHandSvg";
import RightHandBackSvg from "./svg/RightHandBack";
import HeadSvg from "./svg/HeadSvg";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRotate } from "@fortawesome/free-solid-svg-icons";

import styles from "./styles/Bodyparts.module.scss";
import { Button } from "react-bootstrap";

function BodyParts({ bodyParts, setBodyParts }: any) {
  const [bodyFront, setBodyFront] = useState<Boolean>(true);
  const [handsFront, setHandsFront] = useState<Boolean>(true);

  const handlePieceClick = (bodyPart: string) => {
    console.log("Click: " + bodyPart);
    setBodyParts((prevArray: string[]) =>
      prevArray.includes(bodyPart)
        ? prevArray.filter((item) => item !== bodyPart)
        : [...prevArray, bodyPart]
    );
  };

  const onClickBody = () => {
    setBodyFront(!bodyFront);
  };

  const onClickHands = () => {
    setHandsFront(!handsFront);
  };

  return (
    <div className={styles.body}>
      <div className={styles.row}>
        <div className={styles.column}>
          {bodyFront ? (
            <BodySvg
              handlePieceClick={handlePieceClick}
              bodyParts={bodyParts}
            />
          ) : (
            <BodyBackSvg
              handlePieceClick={handlePieceClick}
              bodyParts={bodyParts}
            />
          )}
        </div>
        <div className={styles.column}>
          <HeadSvg handlePieceClick={handlePieceClick} bodyParts={bodyParts} />
        </div>
        <div className={styles.column}>
            {handsFront ? (
              <LeftHandSvg
                handlePieceClick={handlePieceClick}
                bodyParts={bodyParts}
              />
            ) : (
              <LeftHandBackSvg
                handlePieceClick={handlePieceClick}
                bodyParts={bodyParts}
              />
            )}
            {handsFront ? (
              <RightHandSvg
                handlePieceClick={handlePieceClick}
                bodyParts={bodyParts}
              />
            ) : (
              <RightHandBackSvg
                handlePieceClick={handlePieceClick}
                bodyParts={bodyParts}
              />
            )}
        </div>
      </div>
      <div className={styles.row}>
        <div className={styles.column}>
          <Button className={styles.rotateBtn} onClick={() => onClickBody()}>
            <FontAwesomeIcon icon={faRotate} className={styles.icon} />
          </Button>
        </div>
        <div className={styles.column}></div>
        <div className={styles.column}>
          <Button className={styles.rotateBtn} onClick={() => onClickHands()}>
            <FontAwesomeIcon icon={faRotate} className={styles.icon} />
          </Button>
        </div>
      </div>
    </div>
  );
}

export default BodyParts;
