import { useEffect } from 'react';
import moment from 'moment/moment';
import { ButtonDefault } from '@/components/buttons/button-default';
import { Text } from '@/components/text/title';
import './style.css';


const AuthModalHeader = () => {
  useEffect(() => {
    console.log('start');
  }, []);

  return (
    <div>
      <Text  />
      <ButtonDefault text="Submit" onClick={() => alert(1)} />
      <time>{moment(Date.now()).format()}</time>
    </div>
  );
};

export {
  AuthModalHeader
};
