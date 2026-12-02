export type CmsResourceKey =
  | "products"
  | "categories"
  | "faqs"
  | "blogs"
  | "industries"
  | "enquiries"
  | "banners"
  | "testimonials"
  | "settings";

export type CmsField = {
  key: string;
  label: string;
  type:
    | "text"
    | "textarea"
    | "number"
    | "boolean"
    | "select"
    | "list"
    | "json"
    | "image"
    | "date"
    | "richtext";
  options?: string[];
  required?: boolean;
  hint?: string;
  uploadFolder?: string;
};

export type CmsResource = {
  key: CmsResourceKey;
  label: string;
  singular: string;
  description: string;
  columns: string[];
  fields: CmsField[];
};

const status: CmsField = {
  key: "status",
  label: "Publishing status",
  type: "select",
  options: ["draft", "published"],
  required: true,
};
const seo: CmsField[] = [
  { key: "seoTitle", label: "SEO title", type: "text" },
  { key: "seoDescription", label: "SEO description", type: "textarea" },
];

export const cmsResources: CmsResource[] = [
  {
    key: "products",
    label: "Products",
    singular: "product",
    description: "Manage catalogue entries and model details.",
    columns: ["name", "sku", "category", "status"],
    fields: [
      { key: "name", label: "Product name", type: "text", required: true },
      { key: "slug", label: "URL slug", type: "text", required: true },
      { key: "sku", label: "Model / SKU", type: "text", required: true },
      { key: "category", label: "Category slug", type: "text", required: true },
      { key: "summary", label: "Short description", type: "textarea", required: true },
      { key: "description", label: "Full description", type: "textarea", required: true },
      {
        key: "image",
        label: "Primary image URL",
        type: "image",
        required: true,
        uploadFolder: "products",
      },
      {
        key: "gallery",
        label: "Product gallery images",
        type: "json",
        uploadFolder: "product-gallery",
        hint: "Select multiple images, preview them, then upload. Remove any image before saving to update the gallery.",
      },
      { key: "sizes", label: "Size range", type: "text" },
      { key: "colours", label: "Colours (one per line)", type: "list" },
      { key: "featured", label: "Featured product", type: "boolean" },
      ...seo,
      status,
    ],
  },
  {
    key: "categories",
    label: "Categories",
    singular: "category",
    description: "Group products into catalogue categories.",
    columns: ["name", "slug", "status"],
    fields: [
      { key: "name", label: "Category name", type: "text", required: true },
      { key: "slug", label: "URL slug", type: "text", required: true },
      { key: "description", label: "Description", type: "textarea" },
      { key: "image", label: "Category image URL", type: "image", uploadFolder: "categories" },
      ...seo,
      status,
    ],
  },
  {
    key: "industries",
    label: "Industries",
    singular: "industry",
    description: "Manage industry copy, needs and photography.",
    columns: ["title", "slug", "status"],
    fields: [
      { key: "title", label: "Industry name", type: "text", required: true },
      { key: "slug", label: "URL slug", type: "text", required: true },
      { key: "description", label: "Description", type: "textarea", required: true },
      { key: "image", label: "Industry image URL", type: "image", uploadFolder: "industries" },
      { key: "needs", label: "Features (one per line)", type: "list" },
      ...seo,
      status,
    ],
  },
  {
    key: "testimonials",
    label: "Testimonials",
    singular: "testimonial",
    description: "Manage testimonials. Verification appears only when explicitly confirmed.",
    columns: ["company", "role", "verified", "status"],
    fields: [
      { key: "quote", label: "Testimonial", type: "textarea", required: true },
      { key: "role", label: "Role", type: "text" },
      { key: "company", label: "Company", type: "text" },
      { key: "industry", label: "Industry", type: "text" },
      { key: "rating", label: "Rating (1 to 5)", type: "number" },
      {
        key: "image",
        label: "Customer image URL",
        type: "image",
        uploadFolder: "testimonials",
      },
      {
        key: "verified",
        label: "Verified B2B buyer",
        type: "boolean",
        hint: "Turn on only for a confirmed buyer.",
      },
      status,
    ],
  },
  {
    key: "blogs",
    label: "Blogs",
    singular: "blog post",
    description: "Edit and publish editorial content.",
    columns: ["title", "category", "status"],
    fields: [
      { key: "title", label: "Title", type: "text", required: true },
      { key: "slug", label: "URL slug", type: "text", required: true },
      { key: "category", label: "Category", type: "select", required: true, options: [] },
      { key: "date", label: "Published date", type: "date" },
      { key: "excerpt", label: "Short description", type: "textarea", required: true },
      { key: "image", label: "Featured image URL", type: "image", uploadFolder: "blogs" },
      {
        key: "body",
        label: "Article content",
        type: "richtext",
        required: true,
      },
      ...seo,
      status,
    ],
  },
  {
    key: "banners",
    label: "Banners & sliders",
    singular: "banner",
    description: "Schedule active homepage banners and calls to action.",
    columns: ["title", "order", "status"],
    fields: [
      { key: "title", label: "Title", type: "text", required: true },
      { key: "subtitle", label: "Subtitle", type: "textarea" },
      {
        key: "desktopImage",
        label: "Desktop image URL",
        type: "image",
        required: true,
        uploadFolder: "banners",
      },
      {
        key: "mobileImage",
        label: "Mobile image URL",
        type: "image",
        uploadFolder: "banners",
      },
      { key: "ctaText", label: "CTA text", type: "text" },
      { key: "ctaUrl", label: "CTA URL", type: "text" },
      { key: "order", label: "Display order", type: "number" },
      { key: "startDate", label: "Start date", type: "date" },
      { key: "endDate", label: "End date", type: "date" },
      status,
    ],
  },
  {
    key: "faqs",
    label: "FAQs",
    singular: "FAQ",
    description: "Manage customer questions and answers.",
    columns: ["question", "category", "status"],
    fields: [
      { key: "question", label: "Question", type: "text", required: true },
      { key: "answer", label: "Answer", type: "textarea", required: true },
      { key: "category", label: "Category", type: "text", required: true },
      status,
    ],
  },
  {
    key: "settings",
    label: "Settings",
    singular: "settings",
    description: "Manage public contact details and homepage copy.",
    columns: ["name", "contactEmail"],
    fields: [
      { key: "name", label: "Brand name", type: "text" },
      { key: "slogan", label: "Slogan", type: "text" },
      { key: "tagline", label: "Tagline", type: "text" },
      { key: "description", label: "Description", type: "textarea" },
      { key: "heroTitle", label: "Homepage heading", type: "text" },
      { key: "heroSubtitle", label: "Homepage supporting text", type: "textarea" },
      { key: "contactEmail", label: "Contact email", type: "text" },
      { key: "phone", label: "Phone", type: "text" },
      { key: "address", label: "Address", type: "textarea" },
      { key: "hours", label: "Business hours", type: "text" },
      { key: "whatsapp", label: "WhatsApp number", type: "text" },
    ],
  },
];

const resourceNavItems = cmsResources.map((resource) => ({
  key: resource.key,
  label: resource.label,
  href: `/admin/${resource.key}`,
}));
/** Enquiries sits directly below Industries and above Testimonials. */
const enquiriesPosition = resourceNavItems.findIndex((item) => item.key === "industries") + 1;

export const adminNavigation = [
  { key: "overview", label: "Overview", href: "/admin" },
  ...resourceNavItems.slice(0, enquiriesPosition),
  { key: "enquiries", label: "Enquiries", href: "/admin/enquiries" },
  ...resourceNavItems.slice(enquiriesPosition),
] as const;

export const adminCopy = {
  title: "SKEEDO Admin",
  loginTitle: "Welcome back",
  loginDescription: "Sign in to manage the SKEEDO website.",
  dashboardTitle: "Overview",
  dashboardDescription: "A live view of catalogue content and customer enquiries.",
  sampleContent: "Published content is visible on the public website.",
  empty: "No records yet. Create the first entry to get started.",
  noResults: "No records match the current search.",
  signIn: "Sign in",
  signOut: "Sign out",
  signingOut: "Signing out…",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  collapseSidebar: "Collapse sidebar",
  expandSidebar: "Expand sidebar",
  accountRole: "Administrator",
  superAdmin: "Super administrator",
  roleLabel: "Role",
  profile: "Profile",
  profileTitle: "Admin profile",
  profileDescription: "Your administrator account details.",
  accountMenu: "Open account menu",
  newEnquiries: "new enquiries",
  create: "Create",
  edit: "Edit",
  view: "View",
  save: "Save changes",
  cancel: "Cancel",
  delete: "Delete",
  deleting: "Deleting…",
  searchPlaceholder: "Search this section",
  allStatuses: "All statuses",
  loading: "Loading records…",
  saving: "Saving…",
  uploadImage: "Upload image",
  uploading: "Uploading…",
  noRecords: "No records yet. Create the first entry to get started.",
  settingsSingleton: "Site settings",
  settingsCannotDelete: "Site settings cannot be deleted.",
  loginError: "Sign-in failed. Check your details and try again.",
  sessionExpired: "Session expired. Sign in again.",
  recordSaved: "Changes saved.",
  recordDeleted: "Record deleted.",
  deleteConfirm: "Delete this record? This action cannot be undone.",
  uploadError: "Image upload failed. Check ImageKit configuration or paste an image URL.",
  pageLabel: "Page",
  ofLabel: "of",
  resultLabel: "records",
  noEnquiries: "Enquiries submitted through the public website will appear here.",
  allEnquiries: "All enquiries",
  enquirySearchPlaceholder: "Search name, company or email",
  filterByType: "Filter enquiries by type",
  actionsLabel: "Actions",
  phoneLabel: "Phone",
  subjectLabel: "Subject",
  productLabel: "Product",
  quantityLabel: "Quantity",
  regionLabel: "Region",
  sourceLabel: "Source",
  messageLabel: "Message",
  editEnquiry: "Edit enquiry",
  editableEnquiryStatuses: ["New", "Contacted", "Converted", "Closed"],
  downloadCsv: "Export CSV",
  statusLabel: "Status",
  notesLabel: "Internal notes",
  verifiedOnly: "Verified B2B buyer",
  nameLabel: "Name",
  companyLabel: "Company",
  emailLabel: "Email",
  typeLabel: "Type",
  receivedLabel: "Received",
  loadError: "This section could not be loaded. Check the database configuration.",
  enquiryStatuses: [
    "New",
    "Contacted",
    "In Progress",
    "Qualified",
    "Converted",
    "Closed",
    "Rejected",
  ],
} as const;

export const adminDashboardCards = [
  { key: "products", label: "Total products", href: "/admin/products", icon: "products" },
  { key: "categories", label: "Categories", href: "/admin/categories", icon: "categories" },
  { key: "blogs", label: "Blog posts", href: "/admin/blogs", icon: "blogs" },
  { key: "enquiries", label: "Total enquiries", href: "/admin/enquiries", icon: "enquiries" },
  { key: "newEnquiries", label: "New enquiries", href: "/admin/enquiries?status=New", icon: "new" },
  {
    key: "pendingEnquiries",
    label: "Pending enquiries",
    href: "/admin/enquiries?status=In%20Progress",
    icon: "pending",
  },
  { key: "testimonials", label: "Testimonials", href: "/admin/testimonials", icon: "testimonials" },
  { key: "banners", label: "Published banners", href: "/admin/banners", icon: "banners" },
] as const;
