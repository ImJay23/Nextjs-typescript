import * as React from 'react';
import { Html, Button } from "@react-email/components";

type VerificationEmailProps = {
  url: string;
};

export function VerificationEmail({ url }: VerificationEmailProps) {
  return (
    <Html lang="en">
      <Button href={url}>Click me</Button>
    </Html>
  );
}

export default VerificationEmail;
