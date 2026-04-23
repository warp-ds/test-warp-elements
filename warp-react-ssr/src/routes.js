export const componentRoutes = [
  {
    slug: 'button',
    title: '<w-button>',
    html: `<div class="col">
      <div class="row">
        <w-button variant="primary">Primary</w-button>
        <w-button variant="secondary">Secondary</w-button>
        <w-button variant="negative">Negative</w-button>
        <w-button variant="utility">Utility</w-button>
        <w-button variant="link">Link style</w-button>
      </div>
      <div class="row">
        <w-button variant="primary" small>Primary small</w-button>
        <w-button quiet>Quiet secondary</w-button>
        <w-button quiet variant="negative">Quiet negative</w-button>
      </div>
      <div class="row">
        <w-button href="https://google.no">Rendered as &lt;a&gt; via href</w-button>
        <w-button variant="primary" loading="">Loading</w-button>
      </div>
      <div class="w-full">
        <w-button full-width variant="primary">Full width</w-button>
      </div>
    </div>`
  },
  {
    slug: 'affix',
    title: '<w-affix>',
    html: `<w-textfield label="Search" placeholder="Type to search" help-text="This is a textfield with affixes">
      <w-affix label="kr" slot="prefix"></w-affix>
      <w-affix label="kr" slot="suffix"></w-affix>
    </w-textfield>`
  },
  {
    slug: 'alert',
    title: '<w-alert>',
    html: `<w-alert show>
      <p>This is an alert message</p>
    </w-alert>`
  },
  {
    slug: 'attention',
    title: '<w-attention>',
    html: `<w-attention id="accessible-attention" placement="right" popover show>
      <div slot="message">
        <p>its a pop!</p>
      </div>
      <w-button aria-details="aria-content" id="accessible-target" slot="target" variant="secondary">Popover</w-button>
    </w-attention>`
  },
  { slug: 'badge', title: '<w-badge>', html: '<w-badge>Badge</w-badge>' },
  {
    slug: 'box',
    title: '<w-box>',
    html: `<w-box bordered neutral bleed>
      <h3>Box Content</h3>
      <p>This is content inside a box component.</p>
    </w-box>`
  },
  {
    slug: 'breadcrumbs',
    title: '<w-breadcrumbs>',
    html: `<w-breadcrumbs>
      <a href="#">Home</a>
      <a href="#">Category</a>
      <span aria-current="page">Page</span>
    </w-breadcrumbs>`
  },
  {
    slug: 'card',
    title: '<w-card>',
    html: `<w-card>
      <div style="padding:16px;">
        <h3>Card Title</h3>
        <p>This is card content with some example text.</p>
      </div>
    </w-card>`
  },
  {
    slug: 'expandable',
    title: '<w-expandable>',
    html: `<w-expandable title="Im expanded" expanded box animated>
      <p>This is the expandable content that can be shown or hidden.</p>
      <p>It can contain multiple paragraphs and other elements.</p>
    </w-expandable>`
  },
  { slug: 'pill', title: '<w-pill>', html: '<w-pill>Pill</w-pill>' },
  {
    slug: 'select',
    title: '<w-select>',
    html: `<w-select label="Choose one" help-text="This is a select component">
      <option value="a">Option A</option>
      <option value="b">Option B</option>
      <option value="c">Option C</option>
    </w-select>`
  },
  {
    slug: 'textfield',
    title: '<w-textfield>',
    html: '<w-textfield label="Your name" placeholder="Type here" help-text="This is a textfield component"></w-textfield>'
  },
  {
    slug: 'textarea',
    title: '<w-textarea>',
    html: '<w-textarea label="Message" placeholder="Write something"></w-textarea>'
  },
  {
    slug: 'link',
    title: '<w-link>',
    html: '<w-link href="https://warp-ds.github.io/">Warp link</w-link>'
  },
  {
    slug: 'modal',
    title: '<w-modal>',
    html: `<div class="col">
      <w-button id="open-modal" variant="secondary" small>Open modal</w-button>
      <w-modal id="demo-modal" aria-label="Demo modal">
        <w-modal-header title="my modal" slot="header"></w-modal-header>
        <div class="col" slot="content">
          <div>Modal content</div>
          <w-button id="close-modal" variant="secondary" small>Close</w-button>
        </div>
      </w-modal>
    </div>`
  },
  {
    slug: 'toast',
    title: '<w-toast-container> / <w-toast>',
    html: '<w-button small id="toast-btn">See Error Example</w-button>'
  },
  {
    slug: 'datepicker',
    title: '<w-datepicker>',
    html: '<w-datepicker label="Pick a date"></w-datepicker>'
  },
  {
    slug: 'combobox',
    title: '<w-combobox>',
    html: '<w-combobox id="demo-combobox" placeholder="Search"></w-combobox>'
  },
  {
    slug: 'dead-toggle',
    title: '<w-dead-toggle>',
    html: '<w-dead-toggle>Dead toggle</w-dead-toggle>'
  },
  {
    slug: 'page-indicator',
    title: '<w-page-indicator>',
    html: '<w-page-indicator page-count="5" selected-page="1"></w-page-indicator>'
  },
  {
    slug: 'pagination',
    title: '<w-pagination>',
    html: `<div class="col">
      <w-pagination current-page-number="2" pages="5"></w-pagination>
      <w-pagination id="controlled-pagination" base-url="/search?page=" pages="10" current-page="1"></w-pagination>
    </div>`
  },
  {
    slug: 'radio',
    title: '<w-radio>',
    html: `<div class="col">
      <w-radio name="demo-radio" value="a">Radio A</w-radio>
      <w-radio name="demo-radio" value="b">Radio B</w-radio>
    </div>`
  },
  {
    slug: 'checkbox',
    title: '<w-checkbox> / <w-checkbox-group>',
    html: `<w-checkbox-group label="Pick some">
      <w-checkbox value="a">A</w-checkbox>
      <w-checkbox value="b">B</w-checkbox>
      <w-checkbox value="c">C</w-checkbox>
    </w-checkbox-group>`
  },
  {
    slug: 'slider',
    title: '<w-slider> / <w-slider-thumb>',
    html: `<w-slider label="Volume" min="0" max="100">
      <w-slider-thumb name="volume"></w-slider-thumb>
    </w-slider>`
  },
  {
    slug: 'step-indicator',
    title: '<w-step-indicator>',
    html: `<w-step-indicator id="controlled-steps">
      <w-step>
        <h4>Step one</h4>
        <p>First step</p>
      </w-step>
      <w-step>
        <h4>Step two</h4>
        <p>Second step</p>
      </w-step>
      <w-step>
        <h4>Step three</h4>
        <p>Third step</p>
      </w-step>
    </w-step-indicator>`
  },
  {
    slug: 'switch',
    title: '<w-switch>',
    html: '<w-switch>Switch</w-switch>'
  },
  {
    slug: 'tabs',
    title: '<w-tabs> / <w-tab>',
    html: `<w-tabs active="tab-panel-2">
      <w-tab for="tab-panel-1" slot="tabs" id="tab1">Tab 1</w-tab>
      <w-tab for="tab-panel-2" slot="tabs" id="tab2">Tab 2</w-tab>
      <w-tab for="tab-panel-3" slot="tabs" id="tab3">Tab 3</w-tab>
      <w-tab-panel id="tab-panel-1" slot="panels">Tab 1</w-tab-panel>
      <w-tab-panel id="tab-panel-2" slot="panels">Tab 2</w-tab-panel>
      <w-tab-panel id="tab-panel-3" slot="panels">Tab 3</w-tab-panel>
    </w-tabs>`
  }
];
