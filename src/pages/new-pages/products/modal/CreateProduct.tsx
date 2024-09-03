import { PlusOutlined, MinusCircleOutlined } from '@ant-design/icons';
import {
  Modal,
  Input,
  Select,
  Upload,
  Space,
  Button,
  Form,
  message,
  FormProps,
} from 'antd';
import { CreateProductRequest } from '../../../../api';
import MyCkEditor from '../../../../components/editor/MyCkEditor';
import { useState } from 'react';
import { api } from '../../../../App';
import { fileToBlob } from '../../../../utils/file.util';
import { ERROR_COMMON } from '../../../../constants/msg.constant';
import { checkAuthError } from '../../../../utils/axios.util';

const { Option } = Select;

export default function CreateProduct({
  openCreateModal,
  setOpenCreateModal,
  reloadData,
  dataAuthors,
  handleOkCreate,
  handleCancelCreate,
}: any) {
  const [description, setDescription] = useState('');
  const [loadingAgreeButton, setLoadingAgreeButton] = useState(false);

  const [form] = Form.useForm();

  const normFile = (e: any) => {
    if (Array.isArray(e)) {
      return e;
    }
    return e?.fileList;
  };

  const onFinish: FormProps<CreateProductRequest>['onFinish'] = async (
    values: any
  ) => {
    const { banner, thumbnail, gallery, ...rest } = values;

    const filterGallery = (itemFilter: any) => {
      if (!itemFilter?.first) {
        return false;
      }

      if (itemFilter?.first?.fileList?.length == 0) {
        return false;
      }

      return true;
    };

    const buildDataImageSetGallery = (item: any) => {
      const { first } = item || {};
      const { fileList } = first || {};
      return fileList.map((data: any) => data.originFileObj);
    };

    const buildPromiseImageSet = (files: any, index: number) => {
      return api.imageSet.postImageSet({
        display_order: index,
        'images[]': files.map((file: any) => fileToBlob(file)),
      });
    };

    const galleryPromises = gallery
      .filter(filterGallery)
      .map(buildDataImageSetGallery)
      .map(buildPromiseImageSet);

    try {
      setLoadingAgreeButton(true);
      const imageSetObject = await Promise.all(galleryPromises);

      const buildBodyCreate = () => {
        const image_set = imageSetObject.map((item) => item.id).flat();
        console.log({ image_set });

        return {
          ...rest,
          thumbnail: fileToBlob(thumbnail[0]?.originFileObj),
          banner: fileToBlob(banner[0]?.originFileObj),
          description,
          'image_set[]': image_set,
          published: 1,
        };
      };
      console.log(buildBodyCreate());

      await api.product.postProducts(buildBodyCreate());
      message.success('Thêm mới sản phẩm thành công');
      reloadData();
      setLoadingAgreeButton(false);
      setOpenCreateModal(false);
    } catch (error: any) {
      checkAuthError(error);
      setLoadingAgreeButton(false);
      message.error(error?.body?.message || ERROR_COMMON);
    }
  };

  const onFinishFailed: FormProps<CreateProductRequest>['onFinishFailed'] = (
    errorInfo
  ) => {
    console.log('Failed:', errorInfo);
  };

  return (
    <Modal
      open={openCreateModal}
      title="Thêm mới"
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
        form={form}
      >
        <Form.Item<CreateProductRequest>
          label="Tên dự án"
          name="name"
          rules={[{ required: true, message: 'Vui lòng nhập tên dự án!' }]}
        >
          <Input />
        </Form.Item>

        <Form.Item<CreateProductRequest>
          label="Link"
          name="external_link"
          // rules={[{ required: true, message: 'Please input your name!' }]}
        >
          <Input />
        </Form.Item>

        <Form.Item<CreateProductRequest>
          label="Tác giả"
          name="author_id"
          // rules={[{ required: true, message: 'Vui lòng chọn tác giả!' }]}
        >
          <Select placeholder="Chọn tác giả">
            {dataAuthors?.data?.map((author: any) => (
              <Option value={author.id}>
                {author.name}({author.email})
              </Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item label="Mô tả">
          <MyCkEditor initialData={''} setData={setDescription} />
          {/* {parse(desciption)} */}
        </Form.Item>

        <Form.Item
          label="Banner"
          name="banner"
          valuePropName="banner"
          getValueFromEvent={normFile}
        >
          <Upload listType="picture-card" name="banner" maxCount={1}>
            <button style={{ border: 0, background: 'none' }} type="button">
              <PlusOutlined />
            </button>
          </Upload>
        </Form.Item>

        <Form.Item
          label="Thumbnail"
          name={'thumbnail'}
          valuePropName="thumbnail"
          getValueFromEvent={normFile}
        >
          <Upload listType="picture-card" name="thumbnail" maxCount={1}>
            <button style={{ border: 0, background: 'none' }} type="button">
              <PlusOutlined />
            </button>
          </Upload>
        </Form.Item>

        <div>Gallery</div>
        <Form.List name="gallery">
          {(fields, { add, remove }) => (
            <>
              {fields.map(({ key, name, ...restField }) => (
                <Space
                  key={key}
                  style={{ display: 'flex', marginBottom: 8 }}
                  align="center"
                >
                  <Form.Item {...restField} name={[name, 'first']}>
                    <Upload listType="picture-card" maxCount={2}>
                      <button
                        style={{ border: 0, background: 'none' }}
                        type="button"
                      >
                        <PlusOutlined />
                      </button>
                    </Upload>
                  </Form.Item>
                  <Button
                    danger
                    shape="circle"
                    type="text"
                    icon={<MinusCircleOutlined />}
                    onClick={() => remove(name)}
                  />
                </Space>
              ))}
              <Form.Item>
                <Button
                  type="dashed"
                  onClick={() => add()}
                  block
                  icon={<PlusOutlined />}
                >
                  Thêm dòng
                </Button>
              </Form.Item>
            </>
          )}
        </Form.List>

        {/* action */}
        <Form.Item>
          <Space style={{ justifyContent: 'center' }}>
            <Button
              type="default"
              htmlType="button"
              onClick={() => {
                setOpenCreateModal(false);
              }}
            >
              Huỷ
            </Button>
            <Button
              type="primary"
              htmlType="submit"
              loading={loadingAgreeButton}
            >
              Đồng ý
            </Button>
          </Space>
        </Form.Item>
      </Form>
    </Modal>
  );
}
