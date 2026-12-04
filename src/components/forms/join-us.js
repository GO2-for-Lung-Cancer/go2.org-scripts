import {
  serializeInputs,
  clearStepsErrors,
  appendStepsErrors,
  setButtonLoading,
  resetButton,
  hideFail,
  showFail,
  showSuccess,
  hideForm,
  postToWebhook,
  acquireBusy,
  bindSubmit,
} from '../../utils/functions'

import isEmail from 'validator/es/lib/isEmail'
import isEmpty from 'validator/es/lib/isEmpty'
import isMobilePhone from 'validator/es/lib/isMobilePhone'

const DEFAULT_WEBHOOK = 'https://hook.us2.make.com/k96lr6zofh8eoy6mvchfk3qvjj5ru7zu'

/**
 * Join-us form: validates name, email and phone, then posts to Make with the database tag.
 * @param {HTMLElement|NodeList} component
 */
export default function (component) {
  const formInstances = component.forEach ? component : [component]

  formInstances.forEach((formInstance) => {
    const webhookAddress = formInstance.dataset.webhook || DEFAULT_WEBHOOK

    const successEl = formInstance.querySelector('.w-form-done')
    const failEl = formInstance.querySelector('.w-form-fail')
    const formEl = formInstance.querySelector('form')
    if (!formEl) return

    bindSubmit(formInstance, formEl, async (submitBtn) => {
      const release = acquireBusy(formInstance)
      if (!release) return

      try {
        hideFail(failEl)

        const data = await serializeInputs(formEl)
        const errors = []

        if (isEmpty((data['first-name'] || '').trim())) {
          errors.push({
            fieldName: 'first-name',
            error: 'Enter your first name.',
            appendAt: '.multi-form14_field-wrapper',
          })
        }
        if (isEmpty((data['last-name'] || '').trim())) {
          errors.push({
            fieldName: 'last-name',
            error: 'Enter your last name.',
            appendAt: '.multi-form14_field-wrapper',
          })
        }
        if (!isEmail((data['email'] || '').trim())) {
          errors.push({
            fieldName: 'email',
            error: 'Enter a valid email address (example: name@email.com)',
            appendAt: '.multi-form14_field-wrapper',
          })
        }
        if (!isMobilePhone(data['phone'] || '', 'any')) {
          errors.push({
            fieldName: 'phone',
            error: 'Enter a valid phone number (digits only, include area code)',
            appendAt: '.multi-form14_field-wrapper',
          })
        }

        clearStepsErrors(formEl)
        if (errors.length > 0) {
          appendStepsErrors(errors, formEl)
          return
        }

        const submitBtnTextEl = submitBtn?.querySelector('.button_text') || submitBtn?.firstChild
        const submitBtnInitialText = submitBtnTextEl?.textContent || 'Submit'
        if (submitBtn) setButtonLoading(submitBtn)

        try {
          await postToWebhook(webhookAddress, { ...data, tag: 'All Database (MM/YC Mirror)' })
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
