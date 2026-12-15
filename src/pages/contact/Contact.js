import { Button } from 'components/Button';
import { Footer } from 'components/Footer';
import { Heading } from 'components/Heading';
import { Icon } from 'components/Icon';
import { Meta } from 'components/Meta';
import { socialLinks } from 'components/Navbar/navData';
import { Section } from 'components/Section';
import { Text } from 'components/Text';
import { tokens } from 'components/ThemeProvider/theme';
import { Transition } from 'components/Transition';
import { VisuallyHidden } from 'components/VisuallyHidden';
import { useFormInput } from 'hooks';
import { useRef, useState } from 'react';
import { classes, cssProps, msToNum, numToMs } from 'utils/style';
import styles from './Contact.module.css';

const emailAddress = 'ev1shoaib@gmail.com';
const cvUrl = '/md-shoaib-rana-cv.pdf';

export const Contact = () => {
  const errorRef = useRef();
  const email = useFormInput('');
  const message = useFormInput('');
  const [sending, setSending] = useState(false);
  const [complete, setComplete] = useState(false);
  const [statusError, setStatusError] = useState('');
  const [copied, setCopied] = useState(false);
  const initDelay = tokens.base.durationS;
  // Field errors show below the sentence instead of being spread onto the DOM.
  const { error: emailError, ...emailProps } = email;
  const { error: messageError, ...messageProps } = message;
  const fieldError = emailError
    ? `Your email: ${emailError}`
    : messageError && `Message: ${messageError}`;

  const onSubmit = async event => {
    event.preventDefault();
    setStatusError('');

    if (sending) return;

    try {
      setSending(true);

      const response = await fetch(`https://formspree.io/f/xeqyplov`, {
        method: 'POST',
        mode: 'cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email.value,
          message: message.value,
        }),
      });

      const responseMessage = await response.json();

      const statusError = getStatusError({
        status: response?.status,
        errorMessage: responseMessage?.error,
        fallback: 'There was a problem sending your message',
      });

      if (statusError) throw new Error(statusError);

      setComplete(true);
      setSending(false);
    } catch (error) {
      setSending(false);
      setStatusError(error.message);
    }
  };

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // No clipboard (insecure context or denied): the address stays selectable.
    }
  };

  return (
    <Section className={styles.contact}>
      <Meta
        title="Contact"
        description="Contact Md. Shoaib Rana about developer and data roles: email, CV, GitHub, LinkedIn or a message."
      />
      <Transition unmount in={!complete} timeout={1600}>
        {(visible, status) => {
          // Each item slides up in turn, 100ms after the one before it.
          const reveal = (order, className) => ({
            className: classes(styles.reveal, className),
            'data-status': status,
            style: getDelay(tokens.base.durationXS, initDelay, order * 0.5),
          });

          return (
            <div className={styles.layout}>
              <form
                action="https://formspree.io/f/xeqyplov"
                className={styles.form}
                method="post"
                onSubmit={onSubmit}
              >
                <VisuallyHidden as="h1">Contact</VisuallyHidden>
                <div className={styles.sentence}>
                  <span {...reveal(0, styles.words)}>Hi Shoaib, I&#8217;m</span>{' '}
                  <input
                    required
                    {...reveal(1, styles.field)}
                    type="email"
                    autoComplete="email"
                    aria-label="Your email"
                    aria-invalid={!!emailError}
                    aria-describedby={fieldError ? 'contact-field-error' : undefined}
                    placeholder="your@email.com"
                    maxLength={512}
                    {...emailProps}
                  />{' '}
                  <span {...reveal(2, styles.words)}>
                    and I&#8217;d like to talk about
                  </span>{' '}
                  <textarea
                    required
                    rows={1}
                    {...reveal(3, classes(styles.field, styles.message))}
                    autoComplete="off"
                    aria-label="Message"
                    aria-invalid={!!messageError}
                    aria-describedby={fieldError ? 'contact-field-error' : undefined}
                    placeholder="a role or a project"
                    maxLength={4096}
                    {...messageProps}
                  />{' '}
                  <Button
                    {...reveal(4, styles.button)}
                    data-sending={sending}
                    disabled={sending}
                    loading={sending}
                    loadingText="Sending..."
                    icon="send"
                    type="submit"
                  >
                    Send
                  </Button>
                </div>
                {fieldError && (
                  <p className={styles.fieldError} id="contact-field-error" role="alert">
                    {fieldError}
                  </p>
                )}
                <Transition in={statusError} timeout={msToNum(tokens.base.durationM)}>
                  {errorStatus => (
                    <div
                      className={styles.formError}
                      data-status={errorStatus}
                      style={cssProps({
                        height: errorStatus ? errorRef.current?.offsetHeight : 0,
                      })}
                    >
                      <div className={styles.formErrorContent} ref={errorRef}>
                        <div className={styles.formErrorMessage}>
                          <Icon className={styles.formErrorIcon} icon="error" />
                          {statusError}
                        </div>
                      </div>
                    </div>
                  )}
                </Transition>
                <Text {...reveal(5, styles.lead)} as="p">
                  Open to developer and data roles, and freelance projects. Based in
                  Dhaka, Bangladesh.
                </Text>
              </form>
              <div {...reveal(6, styles.rail)}>
                <a className={styles.emailLink} href={`mailto:${emailAddress}`}>
                  {emailAddress}
                </a>
                <Button
                  secondary
                  icon={copied ? 'check' : 'copy'}
                  onClick={onCopy}
                  aria-label="Copy email address"
                >
                  {copied ? 'Copied' : 'Copy'}
                </Button>
                <Button secondary icon="arrowDown" href={cvUrl} download>
                  Download CV
                </Button>
                <ul className={styles.socials}>
                  {socialLinks.map(({ label, url, icon }) => (
                    <li key={label}>
                      <a
                        className={styles.social}
                        href={url}
                        aria-label={label}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Icon icon={icon} />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        }}
      </Transition>
      <Transition unmount in={complete}>
        {(visible, status) => (
          <div className={styles.complete} aria-live="polite">
            <Heading
              level={3}
              as="h3"
              className={styles.completeTitle}
              data-status={status}
            >
              Message Sent
            </Heading>
            <Text
              size="l"
              as="p"
              className={styles.completeText}
              data-status={status}
              style={getDelay(tokens.base.durationXS)}
            >
              I’ll get back to you within a couple days, sit tight
            </Text>
            <Button
              secondary
              iconHoverShift
              className={styles.completeButton}
              data-status={status}
              style={getDelay(tokens.base.durationM)}
              href="/"
              icon="chevronRight"
            >
              Back to homepage
            </Button>
          </div>
        )}
      </Transition>
      <Footer className={styles.footer} />
    </Section>
  );
};

function getStatusError({
  status,
  errorMessage,
  fallback = 'There was a problem with your request',
}) {
  if (status === 200) return false;

  const statuses = {
    500: 'There was a problem with the server, try again later',
    404: 'There was a problem connecting to the server. Make sure you are connected to the internet',
  };

  if (errorMessage) {
    return errorMessage;
  }

  return statuses[status] || fallback;
}

function getDelay(delayMs, offset = numToMs(0), multiplier = 1) {
  const numDelay = msToNum(delayMs) * multiplier;
  return cssProps({ delay: numToMs((msToNum(offset) + numDelay).toFixed(0)) });
}
