/*
  Casting Call site settings.

  Without a backend, the site saves every form on the visitor's own device.
  To have registrations, enquiries and membership requests reach the agency:

  formEndpoint: a form-to-email service URL (for example a Formspree form,
                https://formspree.io/f/xxxxxxx). Every form is posted there.
  contactEmail: the agency's inbox. If no endpoint is set, or sending fails,
                visitors get a "Send by email" button that opens their mail app.
*/
window.CC_CONFIG = {
  formEndpoint: '',
  contactEmail: ''
};
