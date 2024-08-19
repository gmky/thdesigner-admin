import { PlusOutlined } from '@ant-design/icons';
import { Button } from 'antd';
import { useState } from 'react';

type Props = {
  handleMain: () => void;
  handleTopButtonHover: () => void;
  handleRightButtonHover: () => void;
  handleBottomButtonHover: () => void;
  handleLeftButtonHover: () => void;

  enableTopButtonHover?: boolean;
  enableRightButtonHover?: boolean;
  enableBottomButtonHover?: boolean;
  enableLeftButtonHover?: boolean;
};

type Position = 'top' | 'right' | 'bottom' | 'left';

function UploadProduct({
  handleMain,
  handleTopButtonHover,
  handleRightButtonHover,
  handleBottomButtonHover,
  handleLeftButtonHover,

  enableTopButtonHover = true,
  enableRightButtonHover = true,
  enableBottomButtonHover = true,
  enableLeftButtonHover = true,
}: Props) {
  const [hover, setHover] = useState(false);

  const getStyle = (position: Position) => {
    const TOP_STYLE = {
      top: '-12px',
      left: '50%',
      transform: 'translateX(-50%)',
    };

    const RIGHT_STYLE = {
      top: '50%',
      right: '-12px',
      transform: 'translateY(-50%)',
    };

    const BOTTOM_STYLE = {
      bottom: '-12px',
      left: '50%',
      transform: 'translateX(-50%)',
    };

    const LEFT_STYLE = {
      top: '50%',
      left: '-12px',
      transform: 'translateY(-50%)',
    };

    switch (position) {
      case 'top':
        return TOP_STYLE;
      case 'right':
        return RIGHT_STYLE;
      case 'bottom':
        return BOTTOM_STYLE;
      case 'left':
        return LEFT_STYLE;
      default:
        return {};
    }
  };

  const renderButtonHover = (position: Position, handleButton: any) => {
    return (
      <Button
        onClick={handleButton}
        shape="circle"
        style={{
          position: 'absolute',
          zIndex: 2,
          ...getStyle(position),
        }}
        size="small"
      >
        <PlusOutlined />
      </Button>
    );
  };

  return (
    <div
      style={{
        width: '102px',
        height: '102px',
        position: 'relative',
        backgroundColor: 'rgba(0, 0, 0, 0.02)',
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => {
        setHover(false);
      }}
    >
      <Button
        type="dashed"
        style={{
          width: '100%',
          height: '100%',
          position: 'relative',
          background: 'none',
        }}
        onClick={handleMain}
      >
        <PlusOutlined />
      </Button>

      {hover &&
        enableTopButtonHover &&
        renderButtonHover('top', handleTopButtonHover)}
      {hover &&
        enableRightButtonHover &&
        renderButtonHover('right', handleRightButtonHover)}
      {hover &&
        enableBottomButtonHover &&
        renderButtonHover('bottom', handleBottomButtonHover)}
      {hover &&
        enableLeftButtonHover &&
        renderButtonHover('left', handleLeftButtonHover)}
    </div>
  );
}

export default UploadProduct;
