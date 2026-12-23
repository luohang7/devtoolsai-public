<script setup lang="ts">
import { ValidationErrorsIBAN, extractIBAN, friendlyFormatIBAN, isQRIBAN, validateIBAN } from 'ibantools';
import type { CKeyValueListItems } from '@/ui/c-key-value-list/c-key-value-list.types';

const { t } = useI18n();

const rawIban = ref('');

const ibanInfo = computed<CKeyValueListItems>(() => {
  const iban = rawIban.value.toUpperCase().replace(/\s/g, '').replace(/-/g, '');

  if (iban === '') {
    return [];
  }

  const { valid: isIbanValid, errorCodes } = validateIBAN(iban);
  const { countryCode, bban } = extractIBAN(iban);
  const ibanErrorKeys: Record<number, string> = {
    [ValidationErrorsIBAN.NoIBANProvided]: 'noIbanProvided',
    [ValidationErrorsIBAN.NoIBANCountry]: 'noIbanCountry',
    [ValidationErrorsIBAN.WrongBBANLength]: 'wrongBbanLength',
    [ValidationErrorsIBAN.WrongBBANFormat]: 'wrongBbanFormat',
    [ValidationErrorsIBAN.ChecksumNotNumber]: 'checksumNotNumber',
    [ValidationErrorsIBAN.WrongIBANChecksum]: 'wrongIbanChecksum',
    [ValidationErrorsIBAN.WrongAccountBankBranchChecksum]: 'wrongAccountBankBranchChecksum',
    [ValidationErrorsIBAN.QRIBANNotAllowed]: 'qrIbanNotAllowed',
  };
  const errors = errorCodes
    .map(errorCode => ibanErrorKeys[errorCode])
    .filter(Boolean)
    .map(key => t(`tools.iban-validator-and-parser.${key}`));

  return [

    {
      label: t('tools.iban-validator-and-parser.isIbanValid'),
      value: isIbanValid,
      showCopyButton: false,
    },
    {
      label: t('tools.iban-validator-and-parser.ibanErrors'),
      value: errors.length === 0 ? undefined : errors,
      hideOnNil: true,
      showCopyButton: false,
    },
    {
      label: t('tools.iban-validator-and-parser.isQrIban'),
      value: isQRIBAN(iban),
      showCopyButton: false,
    },
    {
      label: t('tools.iban-validator-and-parser.countryCode'),
      value: countryCode,
    },
    {
      label: t('tools.iban-validator-and-parser.bban'),
      value: bban,
    },
    {
      label: t('tools.iban-validator-and-parser.ibanFriendlyFormat'),
      value: friendlyFormatIBAN(iban),
    },
  ];
});

const ibanExamples = [
  'FR7630006000011234567890189',
  'DE89370400440532013000',
  'GB29NWBK60161331926819',
];
</script>

<template>
  <div>
    <c-input-text v-model:value="rawIban" :placeholder="t('tools.iban-validator-and-parser.placeholder')" test-id="iban-input" />

    <c-card v-if="ibanInfo.length > 0" mt-5>
      <c-key-value-list :items="ibanInfo" data-test-id="iban-info" />
    </c-card>

    <c-card :title="t('tools.iban-validator-and-parser.validExamples')" mt-5>
      <div v-for="iban in ibanExamples" :key="iban">
        <c-text-copyable :value="iban" font-mono :displayed-value="friendlyFormatIBAN(iban)" />
      </div>
    </c-card>
  </div>
</template>
