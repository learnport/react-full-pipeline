import type { FC } from 'react';

interface IButtonDefault {
  onClick: () => void;
  text: string
}

const ButtonDefault: FC<IButtonDefault> = ({onClick, text}) => {
  return (
    <div onClick={onClick}>
      {text}
    </div>
  );
};

export {
  ButtonDefault
};
