import { Pressable, View } from 'react-native';

import type { BusinessType } from '@/api/types';
import { Icon, type IconName } from '@/components/icon';
import { IconTile, TINT } from '@/components/icon-tile';
import { ThemedText } from '@/components/themed-text';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useT } from '@/lib/i18n';

const OPTIONS: { type: BusinessType; icon: IconName; tint: string }[] = [
  { type: 'RETAIL', icon: 'bag', tint: TINT.indigo },
  { type: 'SERVICE', icon: 'wrench', tint: TINT.emerald },
  { type: 'HYBRID', icon: 'store', tint: TINT.amber },
];

/**
 * "What does your shop do?" — three big cards, then (for service businesses,
 * when `onSamplePricesChange` is given) an opt-in sample repair price list.
 */
export function BusinessTypePicker({
  value,
  onChange,
  samplePrices = false,
  onSamplePricesChange,
}: {
  value: BusinessType;
  onChange: (type: BusinessType) => void;
  samplePrices?: boolean;
  onSamplePricesChange?: (on: boolean) => void;
}) {
  const theme = useTheme();
  const t = useT();
  return (
    <View style={{ gap: Spacing.two }} accessibilityRole="radiogroup" accessibilityLabel={t('businessType.title')}>
      <ThemedText type="small" themeColor="textSecondary">
        {t('businessType.title')}
      </ThemedText>
      {OPTIONS.map((o) => {
        const selected = o.type === value;
        return (
          <Pressable
            key={o.type}
            accessibilityRole="radio"
            accessibilityState={{ selected }}
            onPress={() => onChange(o.type)}
            style={({ pressed }) => ({
              flexDirection: 'row',
              alignItems: 'center',
              gap: Spacing.three,
              padding: Spacing.three,
              borderRadius: Radius.lg,
              borderCurve: 'continuous',
              borderWidth: 1.5,
              borderColor: selected ? theme.primary : theme.border,
              backgroundColor: selected ? `${theme.primary}0F` : theme.backgroundElement,
              opacity: pressed ? 0.8 : 1,
            })}>
            <IconTile name={o.icon} tint={o.tint} size={40} />
            <View style={{ flex: 1, gap: 2 }}>
              <ThemedText type="smallBold">{t(`businessType.${o.type}`)}</ThemedText>
              <ThemedText type="caption" themeColor="textSecondary">
                {t(`businessType.${o.type}_hint`)}
              </ThemedText>
            </View>
            <Icon name={selected ? 'check' : 'circle'} size={22} color={selected ? theme.primary : theme.textSecondary} />
          </Pressable>
        );
      })}

      {value !== 'RETAIL' && onSamplePricesChange && (
        <View style={{ gap: Spacing.two, marginTop: Spacing.two }}>
          <ThemedText type="small" themeColor="textSecondary">
            {t('businessType.template')}
          </ThemedText>
          {/* Optional, off by default: a shop that isn't a phone repair shop shouldn't get its prices. */}
          <Pressable
            accessibilityRole="checkbox"
            accessibilityState={{ checked: samplePrices }}
            onPress={() => onSamplePricesChange(!samplePrices)}
            style={({ pressed }) => ({
              flexDirection: 'row',
              alignItems: 'center',
              gap: Spacing.three,
              padding: Spacing.three,
              borderRadius: Radius.lg,
              borderCurve: 'continuous',
              borderWidth: 1.5,
              borderColor: samplePrices ? theme.primary : theme.border,
              backgroundColor: samplePrices ? `${theme.primary}0F` : theme.backgroundElement,
              opacity: pressed ? 0.8 : 1,
            })}>
            <IconTile name="device" tint={TINT.sky} size={40} />
            <View style={{ flex: 1, gap: 2 }}>
              <ThemedText type="smallBold">{t('businessType.samplePrices')}</ThemedText>
              <ThemedText type="caption" themeColor="textSecondary">
                {t('businessType.samplePricesHint')}
              </ThemedText>
            </View>
            <Icon name={samplePrices ? 'check' : 'circle'} size={22} color={samplePrices ? theme.primary : theme.textSecondary} />
          </Pressable>
        </View>
      )}
    </View>
  );
}
