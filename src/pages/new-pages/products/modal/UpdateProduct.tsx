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
import { fileToBlob } from '../../../../utils/file.util';
import { api } from '../../../../App';
import { ERROR_COMMON } from '../../../../constants/msg.constant';
import { checkAuthError } from '../../../../utils/axios.util';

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
  const [description, setDescription] = useState(
    decodeHTML(itemUpdate.description)
  );
  const [imageSetDeleteId, setImageSetDeleteId] = useState<any[]>([]);
  const [thumbnailUpdate, setThumbnailUpdate] = useState<any>(null);
  const [bannerUpdate, setBannerUpdate] = useState<any>(null);
  const [loadingAgreeButton, setLoadingAgreeButton] = useState(false);

  function decodeHTML(html: any) {
    var txt = document.createElement('textarea');
    txt.innerHTML = html;
    return txt.value;
  }

  const buildImageSetData = async (gallery: any) => {
    if (!gallery) {
      return [];
    }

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
        display_order: index + itemUpdate.image_set.length,
        'images[]': files.map((file: any) => fileToBlob(file)),
      });
    };

    const galleryPromises = gallery
      .filter(filterGallery)
      .map(buildDataImageSetGallery)
      .map(buildPromiseImageSet);

    const imageSetObject = await Promise.all(galleryPromises);

    const image_set = imageSetObject.map((item) => item.id).flat();

    return image_set;
  };

  const buildThumbnailData = (thumbnail: any) => {
    if (thumbnail) {
      return fileToBlob(thumbnail);
    }

    return null;
  };

  const buildBannerData = (banner: any) => {
    if (banner) {
      return fileToBlob(banner);
    }

    return null;
  };

  const onFinish: FormProps<CreateProductRequest>['onFinish'] = async (
    values: any
  ) => {
    const { gallery, ...rest } = values;

    try {
      setLoadingAgreeButton(true);
      const buildBodyUpdate = async () => {
        return {
          ...rest,
          thumbnail: buildThumbnailData(thumbnailUpdate),
          banner: buildBannerData(bannerUpdate),
          description,
          'image_set[]': await buildImageSetData(gallery),
          published: 1,
        };
      };

      await api.product.postProducts1(itemUpdate?.id, await buildBodyUpdate());
      message.success('Cập nhật sản phẩm thành công');
      reloadData();
      setLoadingAgreeButton(false);
      setOpenUpdateModal(false);
      imageSetDeleteId.forEach((id) => {
        api.imageSet.deleteImageSet(id).then().catch();
      });
    } catch (error: any) {
      setLoadingAgreeButton(false);
      checkAuthError(error);
      message.error(error?.body?.message || ERROR_COMMON);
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
      .filter((imgFilter: any) => imgFilter?.images?.length > 0)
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

        <Form.Item<CreateProductRequest> label="Link" name="external_link">
          <Input />
        </Form.Item>

        <Form.Item<CreateProductRequest> label="Tác giả" name="author_id">
          <Select placeholder="Chọn tác giả">
            {dataAuthors?.data?.map((author: any) => (
              <Option value={author.id}>
                {author.name}({author.email})
              </Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item label="Mô tả">
          <MyCkEditor
            initialData={decodeHTML(itemUpdate?.description)}
            setData={setDescription}
          />
        </Form.Item>

        <Form.Item
          label="Banner"
          name="banner"
          valuePropName="banner"
          getValueFromEvent={normFile}
        >
          <Space>
            {!bannerUpdate && <Image src={itemUpdate.banner} width={101.17} />}
            <Upload
              listType="picture-card"
              name="banner"
              maxCount={1}
              onRemove={() => {
                setBannerUpdate(null);
              }}
              beforeUpload={(file) => {
                setBannerUpdate(file);
                return file;
              }}
            >
              <button style={{ border: 0, background: 'none' }} type="button">
                <PlusOutlined />
              </button>
            </Upload>
          </Space>
        </Form.Item>

        <Form.Item
          label="Thumbnail"
          name={'thumbnail'}
          valuePropName="thumbnail"
          getValueFromEvent={normFile}
        >
          <Space>
            {!thumbnailUpdate && (
              <Image src={itemUpdate.thumbnail} width={101.17} />
            )}

            <Upload
              listType="picture-card"
              name="thumbnail"
              maxCount={1}
              onRemove={() => {
                setThumbnailUpdate(null);
              }}
              beforeUpload={(file) => {
                setThumbnailUpdate(file);
                return file;
              }}
            >
              <button style={{ border: 0, background: 'none' }} type="button">
                <PlusOutlined />
              </button>
            </Upload>
          </Space>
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
