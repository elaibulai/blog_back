import type { Schema, Struct } from '@strapi/strapi';

export interface AboutContent extends Struct.ComponentSchema {
  collectionName: 'components_about_contents';
  info: {
    displayName: 'content';
  };
  attributes: {
    desc: Schema.Attribute.Text;
    list: Schema.Attribute.Component<'shared.img-list', true>;
    title: Schema.Attribute.String;
  };
}

export interface CaseFour extends Struct.ComponentSchema {
  collectionName: 'components_case_fours';
  info: {
    displayName: 'four';
  };
  attributes: {
    list: Schema.Attribute.Component<'case.four-list', true>;
  };
}

export interface CaseFourList extends Struct.ComponentSchema {
  collectionName: 'components_case_four_lists';
  info: {
    displayName: 'fourList';
  };
  attributes: {
    cover: Schema.Attribute.Media<'images' | 'files'>;
    slug: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface CaseOne extends Struct.ComponentSchema {
  collectionName: 'components_case_ones';
  info: {
    displayName: 'one';
  };
  attributes: {
    list: Schema.Attribute.Component<'case.one-list', true>;
  };
}

export interface CaseOneList extends Struct.ComponentSchema {
  collectionName: 'components_case_one_lists';
  info: {
    displayName: 'oneList';
  };
  attributes: {
    cover: Schema.Attribute.Media<'images' | 'files'>;
    desc: Schema.Attribute.Text;
    slug: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface CaseThree extends Struct.ComponentSchema {
  collectionName: 'components_case_threes';
  info: {
    displayName: 'three';
  };
  attributes: {
    desc: Schema.Attribute.Text;
    list: Schema.Attribute.Component<'case.three-list', true>;
    title: Schema.Attribute.String;
  };
}

export interface CaseThreeList extends Struct.ComponentSchema {
  collectionName: 'components_case_three_lists';
  info: {
    displayName: 'threeList';
  };
  attributes: {
    back: Schema.Attribute.Media<'images' | 'files'>;
    img: Schema.Attribute.Media<'images' | 'files'>;
    title: Schema.Attribute.String;
  };
}

export interface ContactConList extends Struct.ComponentSchema {
  collectionName: 'components_contact_con_lists';
  info: {
    displayName: 'conList';
  };
  attributes: {
    desc: Schema.Attribute.Text;
    img: Schema.Attribute.Media<'images' | 'files'>;
    link: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface ContactInfo extends Struct.ComponentSchema {
  collectionName: 'components_contact_infos';
  info: {
    displayName: 'info';
  };
  attributes: {
    list: Schema.Attribute.Component<'contact.info-list', true>;
    title: Schema.Attribute.String;
  };
}

export interface ContactInfoList extends Struct.ComponentSchema {
  collectionName: 'components_contact_info_lists';
  info: {
    displayName: 'infoList';
  };
  attributes: {
    img: Schema.Attribute.Media<'images' | 'files'>;
    text: Schema.Attribute.Text;
  };
}

export interface ContactList extends Struct.ComponentSchema {
  collectionName: 'components_contact_lists';
  info: {
    displayName: 'list';
  };
  attributes: {
    desc: Schema.Attribute.Text;
    img: Schema.Attribute.Media<'images' | 'files'>;
    link: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface ContactMedia extends Struct.ComponentSchema {
  collectionName: 'components_contact_media';
  info: {
    displayName: 'media';
  };
  attributes: {
    link: Schema.Attribute.String;
    media: Schema.Attribute.Enumeration<
      [
        'Facebook',
        'WhatsApp',
        'Instagram',
        'TikTok',
        'YouTube',
        'Reddit',
        'Telegram',
        'Messenger',
        'Wechat',
      ]
    >;
  };
}

export interface GlobalCompany extends Struct.ComponentSchema {
  collectionName: 'components_global_companies';
  info: {
    displayName: 'company';
  };
  attributes: {
    address: Schema.Attribute.Text;
    email: Schema.Attribute.String;
    phone: Schema.Attribute.String;
    whatsapp: Schema.Attribute.String;
  };
}

export interface GlobalFooter extends Struct.ComponentSchema {
  collectionName: 'components_global_footers';
  info: {
    displayName: 'footer';
  };
  attributes: {
    copyright: Schema.Attribute.Text;
    list: Schema.Attribute.Component<'global.list', true>;
    media: Schema.Attribute.Component<'global.media', true>;
  };
}

export interface GlobalLinkList extends Struct.ComponentSchema {
  collectionName: 'components_global_link_lists';
  info: {
    displayName: 'linkList';
  };
  attributes: {
    link: Schema.Attribute.String;
    text: Schema.Attribute.String;
  };
}

export interface GlobalList extends Struct.ComponentSchema {
  collectionName: 'components_global_lists';
  info: {
    displayName: 'list';
  };
  attributes: {
    list: Schema.Attribute.Component<'global.link-list', true>;
    title: Schema.Attribute.String;
  };
}

export interface GlobalMedia extends Struct.ComponentSchema {
  collectionName: 'components_global_media';
  info: {
    displayName: 'media';
  };
  attributes: {
    link: Schema.Attribute.String;
    svg: Schema.Attribute.Enumeration<
      [
        'Facebook',
        'Tiktok',
        'Instagram',
        'Youtobe',
        'WeChat',
        'Whatsapp',
        'Reddit',
        'Telegram',
        'Messenger',
      ]
    >;
  };
}

export interface GlobalOneList extends Struct.ComponentSchema {
  collectionName: 'components_global_one_lists';
  info: {
    displayName: 'oneList';
  };
  attributes: {
    desc: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface GlobalStep extends Struct.ComponentSchema {
  collectionName: 'components_global_steps';
  info: {
    displayName: 'step';
  };
  attributes: {
    img: Schema.Attribute.Media<'images' | 'files'>;
    list: Schema.Attribute.Component<'global.step-list', true>;
    tip: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface GlobalStepList extends Struct.ComponentSchema {
  collectionName: 'components_global_step_lists';
  info: {
    displayName: 'stepList';
  };
  attributes: {
    img: Schema.Attribute.Media<'images' | 'files'>;
    text: Schema.Attribute.String;
  };
}

export interface HomeAbout extends Struct.ComponentSchema {
  collectionName: 'components_home_abouts';
  info: {
    displayName: 'about';
  };
  attributes: {
    back: Schema.Attribute.Media<'images' | 'files'>;
    desc: Schema.Attribute.Text;
    title: Schema.Attribute.String;
    video: Schema.Attribute.Media<'files' | 'videos'>;
  };
}

export interface HomeBanner extends Struct.ComponentSchema {
  collectionName: 'components_home_banners';
  info: {
    displayName: 'banner';
  };
  attributes: {
    list: Schema.Attribute.Component<'home.banner-list', true>;
  };
}

export interface HomeBannerList extends Struct.ComponentSchema {
  collectionName: 'components_home_banner_lists';
  info: {
    displayName: 'bannerList';
  };
  attributes: {
    cover: Schema.Attribute.Media<'images' | 'files'>;
    desc: Schema.Attribute.Text;
    title: Schema.Attribute.Text;
    video: Schema.Attribute.Media<'files' | 'videos'>;
  };
}

export interface HomeCase extends Struct.ComponentSchema {
  collectionName: 'components_home_cases';
  info: {
    displayName: 'case';
  };
  attributes: {
    cases: Schema.Attribute.Relation<'oneToMany', 'api::case.case'>;
    desc: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface HomeDeck extends Struct.ComponentSchema {
  collectionName: 'components_home_decks';
  info: {
    displayName: 'deck';
  };
  attributes: {
    bottomDesc: Schema.Attribute.Text;
    bottomInfo: Schema.Attribute.String;
    desc: Schema.Attribute.Text;
    imgs: Schema.Attribute.Media<'images' | 'files', true>;
    info: Schema.Attribute.Text;
    list: Schema.Attribute.Component<'shared.list', true>;
    tip: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface HomeProducts extends Struct.ComponentSchema {
  collectionName: 'components_home_products';
  info: {
    displayName: 'products';
  };
  attributes: {
    desc: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface ProductBanner extends Struct.ComponentSchema {
  collectionName: 'components_product_banners';
  info: {
    displayName: 'banner';
  };
  attributes: {
    cover: Schema.Attribute.Media<'images' | 'files'>;
    title: Schema.Attribute.Text;
    video: Schema.Attribute.Media<'files' | 'videos'>;
  };
}

export interface ProductColorList extends Struct.ComponentSchema {
  collectionName: 'components_product_color_lists';
  info: {
    displayName: 'colorList';
  };
  attributes: {
    afImg: Schema.Attribute.Media<'images' | 'files'>;
    beImg: Schema.Attribute.Media<'images' | 'files'>;
    color: Schema.Attribute.String;
  };
}

export interface ProductInstall extends Struct.ComponentSchema {
  collectionName: 'components_product_installs';
  info: {
    displayName: 'install';
  };
  attributes: {
    desc: Schema.Attribute.Text;
    list: Schema.Attribute.Component<'product.sys-list', true>;
    tip: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface ProductLive extends Struct.ComponentSchema {
  collectionName: 'components_product_lives';
  info: {
    displayName: 'live';
  };
  attributes: {
    desc: Schema.Attribute.Text;
    imgs: Schema.Attribute.Media<'images' | 'files', true>;
    title: Schema.Attribute.String;
  };
}

export interface ProductSku extends Struct.ComponentSchema {
  collectionName: 'components_product_skus';
  info: {
    displayName: 'sku';
  };
  attributes: {
    attribute: Schema.Attribute.Text;
    tag: Schema.Attribute.String;
  };
}

export interface ProductSysList extends Struct.ComponentSchema {
  collectionName: 'components_product_sys_lists';
  info: {
    displayName: 'sysList';
  };
  attributes: {
    img: Schema.Attribute.Media<'images'>;
    text: Schema.Attribute.String;
  };
}

export interface ProductSystem extends Struct.ComponentSchema {
  collectionName: 'components_product_systems';
  info: {
    displayName: 'system';
  };
  attributes: {
    desc: Schema.Attribute.Text;
    imgList: Schema.Attribute.Component<'product.sys-list', true>;
    info: Schema.Attribute.String;
    list: Schema.Attribute.Component<'product.sys-list', true>;
    mainImg: Schema.Attribute.Media<'images' | 'files'>;
    tip: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface SharedAttr extends Struct.ComponentSchema {
  collectionName: 'components_shared_attrs';
  info: {
    displayName: 'attr';
  };
  attributes: {
    key: Schema.Attribute.String;
    value: Schema.Attribute.String;
  };
}

export interface SharedBanner extends Struct.ComponentSchema {
  collectionName: 'components_shared_banners';
  info: {
    displayName: 'banner';
  };
  attributes: {
    background: Schema.Attribute.Media<'images'>;
  };
}

export interface SharedButton extends Struct.ComponentSchema {
  collectionName: 'components_shared_buttons';
  info: {
    displayName: 'button';
  };
  attributes: {
    link: Schema.Attribute.String;
    text: Schema.Attribute.String;
  };
}

export interface SharedImgList extends Struct.ComponentSchema {
  collectionName: 'components_shared_img_lists';
  info: {
    displayName: 'imgList';
  };
  attributes: {
    desc: Schema.Attribute.Text;
    img: Schema.Attribute.Media<'images' | 'files'>;
    title: Schema.Attribute.String;
  };
}

export interface SharedList extends Struct.ComponentSchema {
  collectionName: 'components_shared_lists';
  info: {
    displayName: 'list';
  };
  attributes: {
    desc: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SharedLongText extends Struct.ComponentSchema {
  collectionName: 'components_shared_long_texts';
  info: {
    displayName: 'longText';
  };
  attributes: {};
}

export interface SharedRichFaq extends Struct.ComponentSchema {
  collectionName: 'components_shared_rich_faqs';
  info: {
    displayName: 'RichFAQ';
  };
  attributes: {
    list: Schema.Attribute.Component<'shared.list', true>;
  };
}

export interface SharedRichImageText extends Struct.ComponentSchema {
  collectionName: 'components_shared_rich_image_texts';
  info: {
    displayName: 'RichImageText';
  };
  attributes: {
    image: Schema.Attribute.Component<'shared.rich-single-image', false>;
    text: Schema.Attribute.Component<'shared.rich-text', false>;
  };
}

export interface SharedRichImgItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_rich_img_items';
  info: {
    displayName: 'RichImgItem';
  };
  attributes: {
    img: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    title: Schema.Attribute.Text;
  };
}

export interface SharedRichMultiImage extends Struct.ComponentSchema {
  collectionName: 'components_shared_rich_multi_images';
  info: {
    displayName: 'RichMultiImage';
  };
  attributes: {
    containerMaxWidth: Schema.Attribute.Integer;
    list: Schema.Attribute.Component<'shared.rich-img-item', true>;
    maxWidth: Schema.Attribute.Integer;
    width: Schema.Attribute.Integer;
  };
}

export interface SharedRichRel extends Struct.ComponentSchema {
  collectionName: 'components_shared_rich_rels';
  info: {
    displayName: 'RichRel';
  };
  attributes: {
    author: Schema.Attribute.Text;
    body: Schema.Attribute.Text;
  };
}

export interface SharedRichSingleImage extends Struct.ComponentSchema {
  collectionName: 'components_shared_rich_single_images';
  info: {
    displayName: 'RichSingleImage';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'>;
    maxWidth: Schema.Attribute.Integer;
    width: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<100>;
  };
}

export interface SharedRichTable extends Struct.ComponentSchema {
  collectionName: 'components_shared_rich_tables';
  info: {
    displayName: 'RichTable';
  };
  attributes: {
    tbody: Schema.Attribute.Component<'table.tbody', false>;
    thead: Schema.Attribute.Component<'table.thead', false>;
  };
}

export interface SharedRichText extends Struct.ComponentSchema {
  collectionName: 'components_shared_rich_texts';
  info: {
    displayName: 'RichText';
  };
  attributes: {
    Text: Schema.Attribute.Blocks;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    displayName: 'Seo';
  };
  attributes: {
    description: Schema.Attribute.Text;
    social: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.Text;
  };
}

export interface SharedTextList extends Struct.ComponentSchema {
  collectionName: 'components_shared_text_lists';
  info: {
    displayName: 'textList';
  };
  attributes: {
    text: Schema.Attribute.Text;
  };
}

export interface SharedTwo extends Struct.ComponentSchema {
  collectionName: 'components_shared_twos';
  info: {
    displayName: 'two';
  };
  attributes: {
    button: Schema.Attribute.Component<'shared.button', false>;
    description: Schema.Attribute.Text;
    img: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.Text;
  };
}

export interface TableOne extends Struct.ComponentSchema {
  collectionName: 'components_table_ones';
  info: {
    displayName: 'one';
  };
  attributes: {
    tbody: Schema.Attribute.Component<'table.one-tbody', false>;
    thead: Schema.Attribute.Component<'table.one-thead', false>;
  };
}

export interface TableOneTbody extends Struct.ComponentSchema {
  collectionName: 'components_table_one_tbodies';
  info: {
    displayName: 'oneTbody';
  };
  attributes: {
    tr: Schema.Attribute.Component<'table.tr', true>;
  };
}

export interface TableOneThead extends Struct.ComponentSchema {
  collectionName: 'components_table_one_theads';
  info: {
    displayName: 'oneThead';
  };
  attributes: {
    tr: Schema.Attribute.Component<'table.tr', true>;
  };
}

export interface TableTbody extends Struct.ComponentSchema {
  collectionName: 'components_table_tbodies';
  info: {
    displayName: 'tbody';
  };
  attributes: {
    tr: Schema.Attribute.Component<'table.tbody-tr', true>;
  };
}

export interface TableTbodyTr extends Struct.ComponentSchema {
  collectionName: 'components_table_tbody_trs';
  info: {
    displayName: 'tbodyTr';
  };
  attributes: {
    td: Schema.Attribute.Component<'shared.text-list', true>;
  };
}

export interface TableTd extends Struct.ComponentSchema {
  collectionName: 'components_table_tds';
  info: {
    displayName: 'td';
  };
  attributes: {
    text: Schema.Attribute.Text;
  };
}

export interface TableThead extends Struct.ComponentSchema {
  collectionName: 'components_table_theads';
  info: {
    displayName: 'thead';
  };
  attributes: {
    tr: Schema.Attribute.Component<'table.thead-tr', true>;
  };
}

export interface TableTheadTr extends Struct.ComponentSchema {
  collectionName: 'components_table_thead_trs';
  info: {
    displayName: 'theadTr';
  };
  attributes: {
    th: Schema.Attribute.Component<'shared.text-list', true>;
  };
}

export interface TableThree extends Struct.ComponentSchema {
  collectionName: 'components_table_threes';
  info: {
    displayName: 'three';
  };
  attributes: {
    tbody: Schema.Attribute.Component<'table.three-tbody', false>;
    thead: Schema.Attribute.Component<'table.three-thead', false>;
  };
}

export interface TableThreeGroup extends Struct.ComponentSchema {
  collectionName: 'components_table_three_groups';
  info: {
    displayName: 'threeGroup';
  };
  attributes: {
    description: Schema.Attribute.Text;
    tr: Schema.Attribute.Component<'table.three-tr', true>;
  };
}

export interface TableThreeTbody extends Struct.ComponentSchema {
  collectionName: 'components_table_three_tbodies';
  info: {
    displayName: 'threeTbody';
  };
  attributes: {
    group: Schema.Attribute.Component<'table.three-group', true>;
  };
}

export interface TableThreeTd extends Struct.ComponentSchema {
  collectionName: 'components_table_three_tds';
  info: {
    displayName: 'threeTd';
  };
  attributes: {
    text: Schema.Attribute.String;
  };
}

export interface TableThreeThead extends Struct.ComponentSchema {
  collectionName: 'components_table_three_theads';
  info: {
    displayName: 'threeThead';
  };
  attributes: {
    tr: Schema.Attribute.Component<'table.three-tr', true>;
  };
}

export interface TableThreeTr extends Struct.ComponentSchema {
  collectionName: 'components_table_three_trs';
  info: {
    displayName: 'threeTr';
  };
  attributes: {
    td: Schema.Attribute.Component<'table.three-td', true>;
  };
}

export interface TableTr extends Struct.ComponentSchema {
  collectionName: 'components_table_trs';
  info: {
    displayName: 'tr';
  };
  attributes: {
    td: Schema.Attribute.Component<'table.td', true>;
  };
}

export interface TableTwo extends Struct.ComponentSchema {
  collectionName: 'components_table_twos';
  info: {
    displayName: 'two';
  };
  attributes: {
    tbody: Schema.Attribute.Component<'table.two-tbody', false>;
    thead: Schema.Attribute.Component<'table.two-thead', false>;
  };
}

export interface TableTwoTbody extends Struct.ComponentSchema {
  collectionName: 'components_table_two_tbodies';
  info: {
    displayName: 'twoTbody';
  };
  attributes: {
    tr: Schema.Attribute.Component<'table.two-tr', true>;
  };
}

export interface TableTwoTd extends Struct.ComponentSchema {
  collectionName: 'components_table_two_tds';
  info: {
    displayName: 'twoTd';
  };
  attributes: {
    attr: Schema.Attribute.Component<'shared.attr', true>;
    img: Schema.Attribute.Media<'images'>;
    text: Schema.Attribute.Text;
    type: Schema.Attribute.Enumeration<['text', 'image', 'attr']> &
      Schema.Attribute.DefaultTo<'text'>;
  };
}

export interface TableTwoThead extends Struct.ComponentSchema {
  collectionName: 'components_table_two_theads';
  info: {
    displayName: 'twoThead';
  };
  attributes: {
    tr: Schema.Attribute.Component<'table.two-tr', true>;
  };
}

export interface TableTwoTr extends Struct.ComponentSchema {
  collectionName: 'components_table_two_trs';
  info: {
    displayName: 'twoTr';
  };
  attributes: {
    td: Schema.Attribute.Component<'table.two-td', true>;
  };
}

export interface VisualizerLife extends Struct.ComponentSchema {
  collectionName: 'components_visualizer_lives';
  info: {
    displayName: 'life';
  };
  attributes: {
    desc: Schema.Attribute.Text;
    tip: Schema.Attribute.String;
    title: Schema.Attribute.Text;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'about.content': AboutContent;
      'case.four': CaseFour;
      'case.four-list': CaseFourList;
      'case.one': CaseOne;
      'case.one-list': CaseOneList;
      'case.three': CaseThree;
      'case.three-list': CaseThreeList;
      'contact.con-list': ContactConList;
      'contact.info': ContactInfo;
      'contact.info-list': ContactInfoList;
      'contact.list': ContactList;
      'contact.media': ContactMedia;
      'global.company': GlobalCompany;
      'global.footer': GlobalFooter;
      'global.link-list': GlobalLinkList;
      'global.list': GlobalList;
      'global.media': GlobalMedia;
      'global.one-list': GlobalOneList;
      'global.step': GlobalStep;
      'global.step-list': GlobalStepList;
      'home.about': HomeAbout;
      'home.banner': HomeBanner;
      'home.banner-list': HomeBannerList;
      'home.case': HomeCase;
      'home.deck': HomeDeck;
      'home.products': HomeProducts;
      'product.banner': ProductBanner;
      'product.color-list': ProductColorList;
      'product.install': ProductInstall;
      'product.live': ProductLive;
      'product.sku': ProductSku;
      'product.sys-list': ProductSysList;
      'product.system': ProductSystem;
      'shared.attr': SharedAttr;
      'shared.banner': SharedBanner;
      'shared.button': SharedButton;
      'shared.img-list': SharedImgList;
      'shared.list': SharedList;
      'shared.long-text': SharedLongText;
      'shared.rich-faq': SharedRichFaq;
      'shared.rich-image-text': SharedRichImageText;
      'shared.rich-img-item': SharedRichImgItem;
      'shared.rich-multi-image': SharedRichMultiImage;
      'shared.rich-rel': SharedRichRel;
      'shared.rich-single-image': SharedRichSingleImage;
      'shared.rich-table': SharedRichTable;
      'shared.rich-text': SharedRichText;
      'shared.seo': SharedSeo;
      'shared.text-list': SharedTextList;
      'shared.two': SharedTwo;
      'table.one': TableOne;
      'table.one-tbody': TableOneTbody;
      'table.one-thead': TableOneThead;
      'table.tbody': TableTbody;
      'table.tbody-tr': TableTbodyTr;
      'table.td': TableTd;
      'table.thead': TableThead;
      'table.thead-tr': TableTheadTr;
      'table.three': TableThree;
      'table.three-group': TableThreeGroup;
      'table.three-tbody': TableThreeTbody;
      'table.three-td': TableThreeTd;
      'table.three-thead': TableThreeThead;
      'table.three-tr': TableThreeTr;
      'table.tr': TableTr;
      'table.two': TableTwo;
      'table.two-tbody': TableTwoTbody;
      'table.two-td': TableTwoTd;
      'table.two-thead': TableTwoThead;
      'table.two-tr': TableTwoTr;
      'visualizer.life': VisualizerLife;
    }
  }
}
