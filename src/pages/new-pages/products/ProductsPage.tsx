import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import {
  Button,
  Checkbox,
  Divider,
  Flex,
  Form,
  FormProps,
  Input,
  Modal,
  Select,
  Space,
  Table,
  Tooltip,
  Upload,
} from 'antd';
import { useEffect, useState } from 'react';
import { ApiClient } from '../../../api';
import MyCkEditor from '../../../components/editor/MyCkEditor';
import UploadProduct from '../../../components/UploadProduct/UploadProduct';

export default function ProductsPage() {
  const [openCreateModal, setOpenCreateModal] = useState(false);
  const [openUpdateModal, setOpenUpdateModal] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [itemUpdate, setItemUpdate] = useState(null);
  const [desciption, setDesciption] = useState('');

  console.log(desciption);

  const geAllProducts = () => {
    new ApiClient().product.getProducts().then((res) => {
      console.log({ res });
    });
  };

  useEffect(() => {
    geAllProducts();
  }, []);

  function handleOkCreate(): void {
    setOpenCreateModal(false);
  }

  function handleCancelCreate(): void {
    setOpenCreateModal(false);
  }

  function handleOkUpdate(): void {
    setOpenUpdateModal(false);
  }

  function handleCancelUpdate(): void {
    setOpenUpdateModal(false);
  }

  function handleOkDelete(): void {
    setOpenDeleteModal(false);
  }

  function handleCancelDelete(): void {
    setOpenDeleteModal(false);
  }

  const dataSource = [
    {
      key: '1',
      name: 'Mike',
      age: 32,
      address: '10 Downing Street',
    },
    {
      key: '2',
      name: 'John',
      age: 42,
      address: '10 Downing Street',
    },
  ];

  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Age',
      dataIndex: 'age',
      key: 'age',
    },
    {
      title: 'Address',
      dataIndex: 'address',
      key: 'address',
    },

    {
      title: 'Action',
      key: 'id',
      render: (item: any) => (
        <Space>
          <Tooltip title="Cập nhật">
            <Button
              type="primary"
              icon={<EditOutlined />}
              onClick={() => {
                setItemUpdate(item);
                console.log(itemUpdate);

                setOpenUpdateModal(true);
              }}
            />
          </Tooltip>
          <Tooltip title="Xoá">
            <Button
              type="primary"
              icon={<DeleteOutlined />}
              onClick={() => {
                setOpenDeleteModal(true);
              }}
              danger
            />
          </Tooltip>
        </Space>
      ),
    },
  ];

  type FieldType = {
    username?: string;
    password?: string;
    remember?: string;
  };

  const onFinish: FormProps<FieldType>['onFinish'] = (values) => {
    console.log('Success:', values);
  };

  const onFinishFailed: FormProps<FieldType>['onFinishFailed'] = (
    errorInfo
  ) => {
    console.log('Failed:', errorInfo);
  };

  const normFile = (e: any) => {
    if (Array.isArray(e)) {
      return e;
    }
    return e?.fileList;
  };

  return (
    <div>
      {/* modal create */}
      <Modal
        open={openCreateModal}
        title="Thêm mới sản phẩm"
        onOk={handleOkCreate}
        onCancel={handleCancelCreate}
        footer={() => <></>}
        okText="Đồng ý"
        cancelText="Huỷ"
        style={{
          minWidth: '70vw',
        }}
      >
        <Form
          name="basic"
          layout="vertical"
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          autoComplete="off"
        >
          <Form.Item<FieldType>
            label="Tên dự án"
            // name="nameProduct"
            // rules={[{ required: true, message: 'Please input your name!' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item label="Mô tả">
            <MyCkEditor initialData={''} setData={setDesciption} />
            {/* {parse(desciption)} */}
          </Form.Item>

          <Form.Item label="">
            <Checkbox>Published</Checkbox>
          </Form.Item>

          <Form.Item label="Loại">
            <Select
              options={[{ value: 'sample', label: <span>sample</span> }]}
            />
          </Form.Item>

          <Form.Item
            label="Banner"
            valuePropName="fileList"
            getValueFromEvent={normFile}
          >
            <Upload listType="picture-card">
              <button style={{ border: 0, background: 'none' }} type="button">
                <PlusOutlined />
              </button>
            </Upload>
          </Form.Item>

          <Form.Item
            label="Thumbnail"
            valuePropName="fileList"
            getValueFromEvent={normFile}
          >
            <Upload listType="picture-card">
              <button style={{ border: 0, background: 'none' }} type="button">
                <PlusOutlined />
              </button>
            </Upload>
          </Form.Item>

          <Form.Item
            label="Gallery"
            valuePropName="fileList"
            getValueFromEvent={normFile}
          >
            {/* <Upload listType="picture-card">
              <button style={{ border: 0, background: 'none' }} type="button">
                <PlusOutlined />
              </button>
            </Upload> */}
            <UploadProduct
              handleMain={() => {
                console.log('main');
              }}
              handleTopButtonHover={() => {
                console.log('handleTopButtonHover');
              }}
              handleRightButtonHover={() => {
                console.log('handleRightButtonHover');
              }}
              handleBottomButtonHover={() => {
                console.log('handleBottomButtonHover');
              }}
              handleLeftButtonHover={() => {
                console.log('handleLeftButtonHover');
              }}
            />
          </Form.Item>

          <Form.Item>
            <Space align="center">
              <Button type="default" htmlType="button">
                Huỷ
              </Button>
              <Button type="primary" htmlType="submit">
                Đồng ý
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>

      {/* modal update */}
      <Modal
        open={openUpdateModal}
        title="Cập nhật sản phẩm"
        onOk={handleOkUpdate}
        onCancel={handleCancelUpdate}
        okText="Đồng ý"
        cancelText="Huỷ"
      >
        <p>Some contents...</p>
        <p>Some contents...</p>
        <p>Some contents...</p>
        <p>Some contents...</p>
        <p>Some contents...</p>
      </Modal>

      {/* modal delete */}
      <Modal
        open={openDeleteModal}
        title="Cập nhật sản phẩm"
        onOk={handleCancelDelete}
        onCancel={handleOkDelete}
        okText="Đồng ý"
        cancelText="Huỷ"
      >
        <p>Bạn có chắc chắn muốn xoá sản phẩm này không</p>
      </Modal>

      <Flex align="flex-end">
        <Button onClick={() => setOpenCreateModal(true)}>Thêm mới</Button>
      </Flex>

      <Divider />

      {/* show all product */}

      <Table dataSource={dataSource} columns={columns} />
    </div>
  );
}
