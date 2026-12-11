private customText(key: string, validatorKey: string, errors: Record<string, any>, fragmentId?: string): string | undefined {
  const raw = errors[validatorKey];
  const resolver = typeof raw === 'function' ? raw : raw?.params;
  const params = {
    ...(typeof raw === 'object' && raw !== null ? raw : {}),
    ...(typeof resolver === 'function' ? resolver() : {}),
  };
  // section-specific message only when the validator carries params (requiredWith / withParams)
  const scoped = typeof resolver === 'function' && fragmentId
    ? customErrorMessages[`${fragmentId}.${key}`]
    : undefined;
  const messages = scoped ?? customErrorMessages[key];
  return resolveMsg(messages?.[validatorKey], params);
}
