import type { Schema, Struct } from '@strapi/strapi';

export interface AboutActions extends Struct.ComponentSchema {
  collectionName: 'components_about_actions';
  info: {
    displayName: 'actions';
  };
  attributes: {
    primary: Schema.Attribute.String;
    secondary: Schema.Attribute.String;
  };
}

export interface AboutChList extends Struct.ComponentSchema {
  collectionName: 'components_about_ch_lists';
  info: {
    displayName: 'chList';
  };
  attributes: {
    desc: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface AboutCharacter extends Struct.ComponentSchema {
  collectionName: 'components_about_characters';
  info: {
    displayName: 'character';
  };
  attributes: {
    desc: Schema.Attribute.Text;
    index: Schema.Attribute.String;
    items: Schema.Attribute.Component<'about.ch-list', true>;
    label: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface AboutOutro extends Struct.ComponentSchema {
  collectionName: 'components_about_outros';
  info: {
    displayName: 'outro';
  };
  attributes: {
    desc: Schema.Attribute.Text;
    primary: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface AboutProfile extends Struct.ComponentSchema {
  collectionName: 'components_about_profiles';
  info: {
    displayName: 'profile';
  };
  attributes: {
    monogram: Schema.Attribute.String;
    note: Schema.Attribute.String;
    rows: Schema.Attribute.Component<'shared.list', true>;
    title: Schema.Attribute.String;
  };
}

export interface AboutStack extends Struct.ComponentSchema {
  collectionName: 'components_about_stacks';
  info: {
    displayName: 'stack';
  };
  attributes: {
    desc: Schema.Attribute.Text;
    groups: Schema.Attribute.Component<'about.stack-list', true>;
    index: Schema.Attribute.String;
    label: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface AboutStackList extends Struct.ComponentSchema {
  collectionName: 'components_about_stack_lists';
  info: {
    displayName: 'stackList';
  };
  attributes: {
    desc: Schema.Attribute.Text;
    items: Schema.Attribute.Component<'shared.text-list', true>;
    level: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface AboutStudy extends Struct.ComponentSchema {
  collectionName: 'components_about_studies';
  info: {
    displayName: 'study';
  };
  attributes: {
    desc: Schema.Attribute.Text;
    index: Schema.Attribute.String;
    items: Schema.Attribute.Component<'about.study-list', true>;
    label: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface AboutStudyList extends Struct.ComponentSchema {
  collectionName: 'components_about_study_lists';
  info: {
    displayName: 'studyList';
  };
  attributes: {
    desc: Schema.Attribute.String;
    title: Schema.Attribute.String;
    year: Schema.Attribute.String;
  };
}

export interface AnimeEntries extends Struct.ComponentSchema {
  collectionName: 'components_anime_entries';
  info: {
    displayName: 'entries';
  };
  attributes: {
    index: Schema.Attribute.String;
    note: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface AnimeFeatured extends Struct.ComponentSchema {
  collectionName: 'components_anime_featureds';
  info: {
    displayName: 'featured';
  };
  attributes: {
    image: Schema.Attribute.Media<'images' | 'files'>;
    kicker: Schema.Attribute.String;
    note: Schema.Attribute.Text;
    nowPlaying: Schema.Attribute.String;
    pause: Schema.Attribute.String;
    pending: Schema.Attribute.String;
    play: Schema.Attribute.String;
    title: Schema.Attribute.String;
    tracks: Schema.Attribute.Component<'anime.tracks', true>;
  };
}

export interface AnimeTracks extends Struct.ComponentSchema {
  collectionName: 'components_anime_tracks';
  info: {
    displayName: 'tracks';
  };
  attributes: {
    caption: Schema.Attribute.String;
    song: Schema.Attribute.Media<'files' | 'audios'>;
    title: Schema.Attribute.String;
  };
}

export interface ContactForm extends Struct.ComponentSchema {
  collectionName: 'components_contact_forms';
  info: {
    displayName: 'form';
  };
  attributes: {
    again: Schema.Attribute.String;
    doneDesc: Schema.Attribute.String;
    doneMail: Schema.Attribute.String;
    doneTitle: Schema.Attribute.String;
    email: Schema.Attribute.String;
    emailPlaceholder: Schema.Attribute.String;
    errEmail: Schema.Attribute.String;
    errMessage: Schema.Attribute.String;
    errName: Schema.Attribute.String;
    message: Schema.Attribute.String;
    messagePlaceholder: Schema.Attribute.String;
    name: Schema.Attribute.String;
    namePlaceholder: Schema.Attribute.String;
    note: Schema.Attribute.String;
    sending: Schema.Attribute.String;
    submit: Schema.Attribute.String;
    topic: Schema.Attribute.String;
    topics: Schema.Attribute.Component<'shared.text-list', true>;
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

export interface ContactSocials extends Struct.ComponentSchema {
  collectionName: 'components_contact_socials';
  info: {
    displayName: 'socials';
  };
  attributes: {
    href: Schema.Attribute.String;
    label: Schema.Attribute.String;
  };
}

export interface GameEntries extends Struct.ComponentSchema {
  collectionName: 'components_game_entries';
  info: {
    displayName: 'entries';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'>;
    index: Schema.Attribute.String;
    info: Schema.Attribute.String;
    note: Schema.Attribute.Text;
    title: Schema.Attribute.String;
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
    monogram: Schema.Attribute.String;
    name: Schema.Attribute.String;
    phone: Schema.Attribute.String;
  };
}

export interface GlobalFooter extends Struct.ComponentSchema {
  collectionName: 'components_global_footers';
  info: {
    displayName: 'footer';
  };
  attributes: {
    built: Schema.Attribute.String;
    cta: Schema.Attribute.String;
    ctaDesc: Schema.Attribute.Text;
    ctaEyebrow: Schema.Attribute.String;
    desc: Schema.Attribute.Text;
    links: Schema.Attribute.Component<'global.list', true>;
    rights: Schema.Attribute.String;
    socials: Schema.Attribute.Component<'global.media', true>;
  };
}

export interface GlobalLinkList extends Struct.ComponentSchema {
  collectionName: 'components_global_link_lists';
  info: {
    displayName: 'linkList';
  };
  attributes: {
    href: Schema.Attribute.String;
    label: Schema.Attribute.String;
  };
}

export interface GlobalList extends Struct.ComponentSchema {
  collectionName: 'components_global_lists';
  info: {
    displayName: 'list';
  };
  attributes: {
    items: Schema.Attribute.Component<'global.link-list', true>;
    title: Schema.Attribute.String;
  };
}

export interface GlobalMedia extends Struct.ComponentSchema {
  collectionName: 'components_global_media';
  info: {
    displayName: 'media';
  };
  attributes: {
    href: Schema.Attribute.String;
    label: Schema.Attribute.Enumeration<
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

export interface HomeCard extends Struct.ComponentSchema {
  collectionName: 'components_home_cards';
  info: {
    displayName: 'card';
  };
  attributes: {
    location: Schema.Attribute.String;
    monogram: Schema.Attribute.String;
    name: Schema.Attribute.String;
    nameEn: Schema.Attribute.String;
    period: Schema.Attribute.String;
    role: Schema.Attribute.String;
    tags: Schema.Attribute.Component<'shared.text-list', true>;
  };
}

export interface HomeEntries extends Struct.ComponentSchema {
  collectionName: 'components_home_entries';
  info: {
    displayName: 'entries';
  };
  attributes: {
    desc: Schema.Attribute.String;
    href: Schema.Attribute.String;
    icon: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface HomeFacts extends Struct.ComponentSchema {
  collectionName: 'components_home_facts';
  info: {
    displayName: 'facts';
  };
  attributes: {
    label: Schema.Attribute.String;
    value: Schema.Attribute.String;
  };
}

export interface HomeHero extends Struct.ComponentSchema {
  collectionName: 'components_home_heroes';
  info: {
    displayName: 'hero';
  };
  attributes: {
    card: Schema.Attribute.Component<'home.card', false>;
    desc: Schema.Attribute.String;
    eyebrow: Schema.Attribute.String;
    greeting: Schema.Attribute.String;
    name: Schema.Attribute.String;
    primary: Schema.Attribute.String;
    role: Schema.Attribute.String;
    scroll: Schema.Attribute.String;
    secondary: Schema.Attribute.String;
    stats: Schema.Attribute.Component<'home.stats', true>;
  };
}

export interface HomeIntro extends Struct.ComponentSchema {
  collectionName: 'components_home_intros';
  info: {
    displayName: 'intro';
  };
  attributes: {
    currently: Schema.Attribute.Component<'shared.text-list', true>;
    currentlyTitle: Schema.Attribute.String;
    desc: Schema.Attribute.Text;
    facts: Schema.Attribute.Component<'home.facts', true>;
    index: Schema.Attribute.String;
    label: Schema.Attribute.String;
    lead: Schema.Attribute.Text;
    more: Schema.Attribute.String;
    skills: Schema.Attribute.Component<'shared.text-list', true>;
    skillsTitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface HomeLife extends Struct.ComponentSchema {
  collectionName: 'components_home_lives';
  info: {
    displayName: 'life';
  };
  attributes: {
    all: Schema.Attribute.String;
    desc: Schema.Attribute.Text;
    entries: Schema.Attribute.Component<'home.entries', true>;
    index: Schema.Attribute.String;
    label: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface HomeMarquee extends Struct.ComponentSchema {
  collectionName: 'components_home_marquees';
  info: {
    displayName: 'marquee';
  };
  attributes: {};
}

export interface HomeStats extends Struct.ComponentSchema {
  collectionName: 'components_home_stats';
  info: {
    displayName: 'stats';
  };
  attributes: {
    label: Schema.Attribute.String;
    value: Schema.Attribute.String;
  };
}

export interface HomeWork extends Struct.ComponentSchema {
  collectionName: 'components_home_works';
  info: {
    displayName: 'work';
  };
  attributes: {
    all: Schema.Attribute.String;
    desc: Schema.Attribute.Text;
    index: Schema.Attribute.String;
    label: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface LifeEntries extends Struct.ComponentSchema {
  collectionName: 'components_life_entries';
  info: {
    displayName: 'entries';
  };
  attributes: {
    chips: Schema.Attribute.Component<'shared.text-list', true>;
    index: Schema.Attribute.String;
    key: Schema.Attribute.String;
    label: Schema.Attribute.String;
    tagline: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface LoveGallery extends Struct.ComponentSchema {
  collectionName: 'components_love_galleries';
  info: {
    displayName: 'gallery';
  };
  attributes: {
    items: Schema.Attribute.Component<'love.items', true>;
    note: Schema.Attribute.String;
    range: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface LoveItems extends Struct.ComponentSchema {
  collectionName: 'components_love_items';
  info: {
    displayName: 'items';
  };
  attributes: {
    date: Schema.Attribute.String;
    img: Schema.Attribute.Media<'images' | 'files'>;
    note: Schema.Attribute.String;
    place: Schema.Attribute.String;
  };
}

export interface LoveNext extends Struct.ComponentSchema {
  collectionName: 'components_love_nexts';
  info: {
    displayName: 'next';
  };
  attributes: {
    href: Schema.Attribute.String;
    index: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface LoveSong extends Struct.ComponentSchema {
  collectionName: 'components_love_songs';
  info: {
    displayName: 'song';
  };
  attributes: {
    author: Schema.Attribute.String;
    cover: Schema.Attribute.Media<'images' | 'files'>;
    kicker: Schema.Attribute.String;
    song: Schema.Attribute.Media<'files' | 'audios'>;
    title: Schema.Attribute.String;
  };
}

export interface LoveTimeline extends Struct.ComponentSchema {
  collectionName: 'components_love_timelines';
  info: {
    displayName: 'timeline';
  };
  attributes: {
    desc: Schema.Attribute.Text;
    title: Schema.Attribute.String;
    year: Schema.Attribute.String;
  };
}

export interface ProductDetail extends Struct.ComponentSchema {
  collectionName: 'components_product_details';
  info: {
    displayName: 'detail';
  };
  attributes: {
    lead: Schema.Attribute.Text;
    sections: Schema.Attribute.Component<'product.sections', true>;
    stats: Schema.Attribute.Component<'shared.list', true>;
  };
}

export interface ProductOutro extends Struct.ComponentSchema {
  collectionName: 'components_product_outros';
  info: {
    displayName: 'outro';
  };
  attributes: {
    desc: Schema.Attribute.Text;
    primary: Schema.Attribute.String;
    secondary: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface ProductSections extends Struct.ComponentSchema {
  collectionName: 'components_product_sections';
  info: {
    displayName: 'sections';
  };
  attributes: {
    body: Schema.Attribute.Component<'shared.text-list', true>;
    title: Schema.Attribute.String;
  };
}

export interface ProductSmall extends Struct.ComponentSchema {
  collectionName: 'components_product_smalls';
  info: {
    displayName: 'small';
  };
  attributes: {
    href: Schema.Attribute.String;
    info: Schema.Attribute.String;
    note: Schema.Attribute.Text;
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
    label: Schema.Attribute.String;
    value: Schema.Attribute.Text;
  };
}

export interface SharedLongText extends Struct.ComponentSchema {
  collectionName: 'components_shared_long_texts';
  info: {
    displayName: 'longText';
  };
  attributes: {};
}

export interface SharedPager extends Struct.ComponentSchema {
  collectionName: 'components_shared_pagers';
  info: {
    displayName: 'pager';
  };
  attributes: {
    next: Schema.Attribute.Component<'love.next', false>;
    prev: Schema.Attribute.Component<'love.next', false>;
  };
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
  attributes: {};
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

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'about.actions': AboutActions;
      'about.ch-list': AboutChList;
      'about.character': AboutCharacter;
      'about.outro': AboutOutro;
      'about.profile': AboutProfile;
      'about.stack': AboutStack;
      'about.stack-list': AboutStackList;
      'about.study': AboutStudy;
      'about.study-list': AboutStudyList;
      'anime.entries': AnimeEntries;
      'anime.featured': AnimeFeatured;
      'anime.tracks': AnimeTracks;
      'contact.form': ContactForm;
      'contact.media': ContactMedia;
      'contact.socials': ContactSocials;
      'game.entries': GameEntries;
      'global.company': GlobalCompany;
      'global.footer': GlobalFooter;
      'global.link-list': GlobalLinkList;
      'global.list': GlobalList;
      'global.media': GlobalMedia;
      'home.card': HomeCard;
      'home.entries': HomeEntries;
      'home.facts': HomeFacts;
      'home.hero': HomeHero;
      'home.intro': HomeIntro;
      'home.life': HomeLife;
      'home.marquee': HomeMarquee;
      'home.stats': HomeStats;
      'home.work': HomeWork;
      'life.entries': LifeEntries;
      'love.gallery': LoveGallery;
      'love.items': LoveItems;
      'love.next': LoveNext;
      'love.song': LoveSong;
      'love.timeline': LoveTimeline;
      'product.detail': ProductDetail;
      'product.outro': ProductOutro;
      'product.sections': ProductSections;
      'product.small': ProductSmall;
      'shared.attr': SharedAttr;
      'shared.banner': SharedBanner;
      'shared.button': SharedButton;
      'shared.img-list': SharedImgList;
      'shared.list': SharedList;
      'shared.long-text': SharedLongText;
      'shared.pager': SharedPager;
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
    }
  }
}
