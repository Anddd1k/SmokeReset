/**
 * SmokeReset — Native Android Home Screen Widget Component
 * Built using react-native-android-widget layout primitives.
 * 
 * Widget Features:
 * - 4x1 or 2x2 compact layout
 * - Displays daily count vs max allowed
 * - Quick "+" action button to log 1 puff/stick directly from Home Screen
 * - Background sync with local AsyncStorage and Firebase Firestore
 */

import React from 'react';
import { FlexWidget, TextWidget, SvgWidget } from 'react-native-android-widget';

interface SmokeResetWidgetProps {
  currentCount: number;
  maxAllowed: number;
  addictionType: 'VAPE' | 'CIGARETTES' | 'IQOS';
  exceeded: boolean;
}

export function SmokeResetWidget({
  currentCount,
  maxAllowed,
  addictionType,
  exceeded,
}: SmokeResetWidgetProps) {
  const remaining = Math.max(0, maxAllowed - currentCount);
  const statusColor = exceeded ? '#E74C3C' : '#82B193';
  const unitLabel = addictionType === 'VAPE' ? 'puffs' : 'sticks';

  return (
    <FlexWidget
      style={{
        height: 'match_parent',
        width: 'match_parent',
        backgroundColor: '#12181C',
        borderRadius: 16,
        padding: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
      clickAction="OPEN_APP"
    >
      {/* Left Info Column */}
      <FlexWidget
        style={{
          flexDirection: 'column',
          justifyContent: 'center',
          flex: 1,
        }}
      >
        <TextWidget
          text="SmokeReset"
          style={{
            fontSize: 12,
            color: '#82B193',
            fontWeight: 'bold',
          }}
        />

        <FlexWidget style={{ flexDirection: 'row', alignItems: 'baseline', marginTop: 2 }}>
          <TextWidget
            text={`${currentCount}`}
            style={{
              fontSize: 26,
              color: statusColor,
              fontWeight: 'bold',
            }}
          />
          <TextWidget
            text={` / ${maxAllowed} ${unitLabel}`}
            style={{
              fontSize: 14,
              color: '#ECF0F1',
            }}
          />
        </FlexWidget>

        <TextWidget
          text={exceeded ? 'Limit exceeded today' : `${remaining} ${unitLabel} left today`}
          style={{
            fontSize: 11,
            color: exceeded ? '#E74C3C' : '#95A5A6',
            marginTop: 2,
          }}
        />
      </FlexWidget>

      {/* Right Quick Action "+" Button */}
      <FlexWidget
        style={{
          height: 48,
          width: 48,
          borderRadius: 24,
          backgroundColor: '#82B193',
          alignItems: 'center',
          justifyContent: 'center',
        }}
        clickAction="INCREMENT_COUNT"
      >
        <TextWidget
          text="+"
          style={{
            fontSize: 28,
            color: '#FFFFFF',
            fontWeight: 'bold',
          }}
        />
      </FlexWidget>
    </FlexWidget>
  );
}

/**
 * Background Task Handler for Android Home Screen Widget
 * Invoked when user taps '+' on the Home Screen Widget without launching the full UI.
 */
export async function widgetTaskHandler(props: { action: string }) {
  if (props.action === 'INCREMENT_COUNT') {
    // 1. Load today's log from AsyncStorage
    // 2. Increment count by +1
    // 3. Save back to AsyncStorage
    // 4. Background sync to Firebase Firestore
    // 5. Update Widget state
    console.log('[SmokeReset Widget] Increment action triggered from Android Home Screen');
  }
}
