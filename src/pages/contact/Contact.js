import { Button } from 'components/Button';
import { Footer } from 'components/Footer';
import { Heading } from 'components/Heading';
import { Icon } from 'components/Icon';
import { Input } from 'components/Input';
import { Meta } from 'components/Meta';
import { socialLinks } from 'components/Navbar/navData';
import { Section } from 'components/Section';
import { Text } from 'components/Text';
import { tokens } from 'components/ThemeProvider/theme';
import { Transition } from 'components/Transition';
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
              <div className={styles.details}>
                <Heading {...reveal(0, styles.title)} level={2} as="h1">
                  Let&#8217;s talk
                </Heading>
                <Text {...reveal(1, styles.lead)} size="l" as="p">
                  Open to developer and data roles. Based in Dhaka, Bangladesh.
                </Text>
                <div {...reveal(2, styles.email)}>
                  <a className={styles.emailLink} href={`mailto:${emailAddress}`}>
                    {emailAddress}
                  </a>
                  <Button
                    secondary
                    className={styles.copy}
                    icon={copied ? 'check' : 'copy'}
                    onClick={onCopy}
                    aria-label="Copy email address"
                  >
                    {copied ? 'Copied' : 'Copy'}
                  </Button>
                </div>
                <Button {...reveal(3)} secondary icon="arrowRight" href={cvUrl} download>
                  Download CV
                </Button>
                <ul {...reveal(4, styles.socials)}>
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
              <form
                action="https://formspree.io/f/xeqyplov"
                className={styles.form}
                method="post"
                onSubmit={onSubmit}
              >
                <Heading {...reveal(1, styles.formTitle)} level={4} as="h2">
                  Or send a message
                </Heading>
                <Input
                  required
                  {...reveal(2, styles.input)}
                  autoComplete="email"
                  label="Your email"
                  type="email"
                  maxLength={512}
                  {...email}
                />
                <Input
                  required
                  multiline
                  {...reveal(3, styles.input)}
                  autoComplete="off"
                  label="Message"
                  maxLength={4096}
                  {...message}
                />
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
                <Button
                  {...reveal(4, styles.button)}
                  data-sending={sending}
                  disabled={sending}
                  loading={sending}
                  loadingText="Sending..."
                  icon="send"
                  type="submit"
                >
                  Send message
                </Button>
              </form>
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
