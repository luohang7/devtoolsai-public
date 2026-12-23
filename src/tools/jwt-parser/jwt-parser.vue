<script setup lang="ts">
import { decodeJwt } from './jwt-parser.service';
import { ALGORITHM_DESCRIPTIONS, CLAIM_DESCRIPTIONS } from './jwt-parser.constants';
import { useValidation } from '@/composable/validation';
import { isNotThrowing } from '@/utils/boolean';
import { withDefaultOnError } from '@/utils/defaults';

const { t, te } = useI18n();

const rawJwt = ref(
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
);

const decodedJWT = computed(() =>
  withDefaultOnError(() => decodeJwt({ jwt: rawJwt.value }), { header: [], payload: [] }),
);

const sections = computed(() => [
  { key: 'header', title: t('tools.jwt-parser.header') },
  { key: 'payload', title: t('tools.jwt-parser.payload') },
] as const);

const validation = useValidation({
  source: rawJwt,
  rules: computed(() => [
    {
      validator: (value: string) => value.length > 0 && isNotThrowing(() => decodeJwt({ jwt: rawJwt.value })),
      message: t('tools.jwt-parser.invalidJwt'),
    },
  ]),
});

function claimDescription(claim: string, fallback?: string) {
  const key = `tools.jwt-parser.claims.${claim}`;
  return te(key) ? t(key) : (fallback ?? CLAIM_DESCRIPTIONS[claim]);
}

function friendlyValue(claim: string, value: string, fallback?: string) {
  if (claim === 'alg') {
    const key = `tools.jwt-parser.algorithms.${value}`;
    if (te(key)) {
      return t(key);
    }
    return fallback ?? ALGORITHM_DESCRIPTIONS[value];
  }
  return fallback;
}
</script>

<template>
  <c-card>
    <c-input-text
      v-model:value="rawJwt"
      :label="t('tools.jwt-parser.inputLabel')"
      :validation="validation"
      :placeholder="t('tools.jwt-parser.inputPlaceholder')"
      rows="5"
      multiline
      raw-text
      autofocus
      mb-3
    />

    <n-table v-if="validation.isValid">
      <tbody>
        <template v-for="section of sections" :key="section.key">
          <th colspan="2" class="table-header">
            {{ section.title }}
          </th>
          <tr v-for="{ claim, claimDescription: description, friendlyValue: friendly, value } in decodedJWT[section.key]" :key="claim + value">
            <td class="claims" style="vertical-align: top;">
              <span font-bold>
                {{ claim }}
              </span>
              <span v-if="claimDescription(claim, description)" ml-2 op-70>
                ({{ claimDescription(claim, description) }})
              </span>
            </td>
            <td style="word-wrap: break-word;word-break: break-all;">
              <span>{{ value }}</span>
              <span v-if="friendlyValue(claim, value, friendly)" ml-2 op-70>
                ({{ friendlyValue(claim, value, friendly) }})
              </span>
            </td>
          </tr>
        </template>
      </tbody>
    </n-table>
  </c-card>
</template>

<style lang="less" scoped>
.table-header {
  text-align: center;
}
</style>
