import {
  setButtonLoading,
  resetButton,
  hideFail,
  showFail,
  showSuccess,
  hideForm,
  postToWebhook,
  acquireBusy,
  bindSubmit,
  clearStepsErrors,
  linkError,
} from '../../utils/functions'

import isEmail from 'validator/es/lib/isEmail'

/**
 * Handles form submission for email-only subscribe forms (footer, banner, etc.).
 * Reads [data-webhook] for the endpoint and [data-tag] for the Mailchimp tag.
 * @param {HTMLElement} component - The form component wrapper element.
 */
export default function (component) {
  const formInstances = component.forEach ? component : [component]

  formInstances.forEach((formInstance) => {
    const webhookAddress = formInstance.dataset.webhook || 'https://hook.us2.make.com/k96lr6zofh8eoy6mvchfk3qvjj5ru7zu'
    const tag = formInstance.dataset.tag

    const successEl = formInstance.querySelector('.w-form-done')
    const failEl = formInstance.querySelector('.w-form-fail')
    const formEl = formInstance.querySelector('form')

    if (!formEl) return

    bindSubmit(formInstance, formEl, async (submitBtn) => {
      const release = acquireBusy(formInstance)
      if (!release) return

      try {
        hideFail(failEl)

        const emailInput = formEl.querySelector('input[name="email"]')
        const email = emailInput ? emailInput.value.trim() : ''

        clearStepsErrors(formInstance)

        if (!isEmail(email)) {
          const errorDiv = document.createElement('div')
          errorDiv.className = 'validation-error'
          errorDiv.textContent = 'Enter a valid email address'
          Object.assign(errorDiv.style, {
            position: 'absolute',
            top: '100%',
            left: '0',
            color: 'red',
            fontSize: '0.875rem',
          })
          formInstance.style.position = 'relative'
          formInstance.appendChild(errorDiv)
          if (emailInput) {
            linkError(emailInput, errorDiv)
            emailInput.focus()
          }
          return
        }

        const submitBtnTextEl = submitBtn?.querySelector('.button_text') || submitBtn?.firstChild
        const submitBtnInitialText = submitBtnTextEl?.textContent || 'Submit'
        if (submitBtn) setButtonLoading(submitBtn)

        try {
          await postToWebhook(webhookAddress, { email, tag })
          hideForm(formEl)
          showSuccess(successEl)
        } catch (error) {
          console.error('Submit fetch error:', error)
          showFail(failEl)
        } finally {
          if (submitBtn) resetButton(submitBtn, submitBtnInitialText)
        }
      } finally {
        release()
      }
    })
  })
}
