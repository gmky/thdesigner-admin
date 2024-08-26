import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import {
  Button,
  Divider,
  Flex,
  Form,
  Image,
  message,
  Modal,
  Space,
  Table,
  TableProps,
  Tooltip,
} from 'antd';
import { useEffect, useState } from 'react';
import { AuthorPageResponse, ProductPageResponse } from '../../../api';
import { api } from '../../../App';
import CreateProduct from './modal/CreateProduct';
import UpdateProduct from './modal/UpdateProduct';
import { ERROR_COMMON } from '../../../constants/msg.constant';
import { checkAuthError } from '../../../utils/axios.util';

export default function ProductsPage() {
  const [openCreateModal, setOpenCreateModal] = useState(false);
  const [openUpdateModal, setOpenUpdateModal] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [itemUpdate, setItemUpdate] = useState<any>();
  const [dataProducts, setDataProducts] = useState<ProductPageResponse>();
  const [dataAuthors, setDataAuthors] = useState<AuthorPageResponse>();
  const [reFetchProducts, setReFetchProducts] = useState(0);

  const [pagination, setPagination] = useState<any>({
    current: 1,
    pageSize: 10,
  });

  const geAllProducts = () => {
    api.product
      .getProducts(pagination.current, pagination.pageSize)
      .then((res) => {
        setDataProducts(res);
        setPagination({
          ...pagination,
          total: res.total,
        });
      });
  };

  const getAllAuthors = () => {
    api.author.getAuthors(1, 100000).then((res) => {
      setDataAuthors(res);
    });
  };

  useEffect(() => {
    geAllProducts();
  }, [reFetchProducts]);

  useEffect(() => {
    getAllAuthors();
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
    api.product
      .deleteProducts(itemUpdate?.id)
      .then(() => {
        setOpenDeleteModal(false);
        message.success('Xoá sản phẩm thành công');
        geAllProducts();
      })
      .catch((error) => {
        checkAuthError(error);
        message.error(error?.body?.message || ERROR_COMMON);
      });
  }

  function handleCancelDelete(): void {
    setOpenDeleteModal(false);
  }

  const columns = [
    {
      title: 'Tên dự án',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Thumbnail',
      dataIndex: 'thumbnail',
      render: (thumbnail: string) => <Image width={40} src={thumbnail} />,
    },
    {
      title: 'Banner',
      dataIndex: 'banner',
      key: 'banner',
      render: (banner: string) => <Image width={40} src={banner} />,
    },

    {
      title: 'Hành động',
      key: 'id',
      render: (item: any) => (
        <Space>
          <Tooltip title="Cập nhật">
            <Button
              type="primary"
              icon={<EditOutlined />}
              onClick={() => {
                api.product
                  .getProducts1(Number(item?.id))
                  .then((res) => {
                    setItemUpdate(res);
                    setOpenUpdateModal(true);
                  })
                  .catch((error) => {
                    message.error(error?.body?.message || ERROR_COMMON);
                  });
              }}
            />
          </Tooltip>
          <Tooltip title="Xoá">
            <Button
              type="primary"
              icon={<DeleteOutlined />}
              onClick={() => {
                setItemUpdate(item);
                setOpenDeleteModal(true);
              }}
              danger
            />
          </Tooltip>
        </Space>
      ),
    },
  ];

  const handleTableChange: TableProps<any>['onChange'] = (paginationTable) => {
    console.log({ paginationTable });

    setPagination(paginationTable);

    setReFetchProducts(reFetchProducts + 1);

    // `dataSource` is useless since `pageSize` changed
    if (pagination.pageSize !== paginationTable?.pageSize) {
      setDataProducts(undefined);
    }
  };

  const reloadData = () => {
    setReFetchProducts(reFetchProducts + 1);
  };

  const [form] = Form.useForm();

  return (
    <div>
      {/* modal create */}

      {openCreateModal && (
        <CreateProduct
          openCreateModal={openCreateModal}
          setOpenCreateModal={setOpenCreateModal}
          reloadData={reloadData}
          dataAuthors={dataAuthors}
          handleOkCreate={handleOkCreate}
          handleCancelCreate={handleCancelCreate}
        />
      )}

      {/* modal update */}
      {openUpdateModal && (
        <UpdateProduct
          openUpdateModal={openUpdateModal}
          setOpenUpdateModal={setOpenUpdateModal}
          handleOkUpdate={handleOkUpdate}
          handleCancelUpdate={handleCancelUpdate}
          dataAuthors={dataAuthors}
          itemUpdate={itemUpdate}
          reloadData={reloadData}
        />
      )}

      {/* modal delete */}
      <Modal
        open={openDeleteModal}
        title="Xác nhận"
        onOk={handleOkDelete}
        onCancel={handleCancelDelete}
        okText="Đồng ý"
        cancelText="Huỷ"
      >
        <p>Bạn có chắc chắn muốn xoá?</p>
      </Modal>

      <Flex align="flex-end">
        <Button
          onClick={() => {
            form.resetFields();
            setOpenCreateModal(true);
          }}
        >
          Thêm mới
        </Button>
      </Flex>

      <Divider />

      {/* show all product */}

      <Table
        dataSource={dataProducts?.data}
        columns={columns}
        pagination={pagination}
        onChange={handleTableChange}
      />
    </div>
  );
}
