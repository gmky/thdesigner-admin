import { PlusOutlined, MinusCircleOutlined } from '@ant-design/icons';
import {
  Button,
  Form,
  FormProps,
  Image,
  Input,
  message,
  Modal,
  Select,
  Space,
  Upload,
} from 'antd';
import { CreateProductRequest } from '../../../../api';
import MyCkEditor from '../../../../components/editor/MyCkEditor';
import { useState } from 'react';
import { fileToBlob } from '../../../../utils/file';
import { api } from '../../../../App';

const { Option } = Select;

export default function UpdateProduct({
  openUpdateModal,
  handleOkUpdate,
  handleCancelUpdate,
  dataAuthors,
  setOpenUpdateModal,
  itemUpdate,
  reloadData,
}: any) {
  const [form] = Form.useForm();
  const [description, setDescription] = useState(itemUpdate.desciption);
  const [imageSetDeleteId, setImageSetDeleteId] = useState<any[]>([]);

  const onFinish: FormProps<CreateProductRequest>['onFinish'] = async (
    values: any
  ) => {
    console.log({ values });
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
      setOpenUpdateModal(false);
    } catch (error: any) {
      message.error(error.message);
    }
  };

  const onFinishFailed: FormProps<CreateProductRequest>['onFinishFailed'] = (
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

  const showOldGallery = () => {
    return itemUpdate.image_set
      .filter((imgFilter: any) => !imageSetDeleteId.includes(imgFilter?.id))
      .map((imgSet: any) => (
        <Space style={{ display: 'flex', marginBottom: 8 }} align="baseline">
          {imgSet?.images.map((img: any) => (
            <Image src={img.path} width={110} />
          ))}
          <Button
            danger
            shape="circle"
            type="text"
            icon={<MinusCircleOutlined />}
            onClick={() => {
              setImageSetDeleteId([...imageSetDeleteId, imgSet?.id]);
            }}
          />
        </Space>
      ));
  };

  return (
    <Modal
      open={openUpdateModal}
      title="Cập nhật"
      onOk={handleOkUpdate}
      onCancel={handleCancelUpdate}
      okText="Đồng ý"
      cancelText="Huỷ"
      footer={<></>}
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
        initialValues={itemUpdate}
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
          <Space>
            {/* {!avatarUpdate && (
              <Image src={itemUpdate.banner} width={101.17} />
            )}
            <Upload listType="picture-card" name="banner" maxCount={1}>
              <button style={{ border: 0, background: 'none' }} type="button">
                <PlusOutlined />
              </button>
            </Upload> */}
          </Space>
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

        {showOldGallery()}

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
                    onClick={() => {
                      remove(name);
                    }}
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
                setOpenUpdateModal(false);
              }}
            >
              Huỷ
            </Button>
            <Button type="primary" htmlType="submit">
              Đồng ý
            </Button>
          </Space>
        </Form.Item>
      </Form>
    </Modal>
  );
}
