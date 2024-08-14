import { Button, Divider, Flex, Modal, Space, Table } from 'antd';
import { useState } from 'react';

export default function ProductsPage() {

  const [openCreateModal, setOpenCreateModal] = useState(false);
  const [openUpdateModal, setOpenUpdateModal] = useState(false);

  
  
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
  ];

  return (
    <div>

      {/* modal create */}
      <Modal
        open={openCreateModal}
        title="Thêm mới sản phẩm"
        onOk={handleOkCreate}
        onCancel={handleCancelCreate}
        okText="Đồng ý"
        cancelText="Huỷ"
      >
        <p>Some contents...</p>
        <p>Some contents...</p>
        <p>Some contents...</p>
        <p>Some contents...</p>
        <p>Some contents...</p>
      </Modal>


      {/*modal update  */}

      {/* modal create */}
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


      <Flex align="flex-end">
        <Button onClick={() => setOpenCreateModal(true)}>Thêm mới</Button>
        <Button onClick={() => setOpenUpdateModal(true)}>Cập nhật</Button>
      </Flex>

      <Divider />

      {/* show all product */}

      <Table dataSource={dataSource} columns={columns} />
    </div>
  );
}
