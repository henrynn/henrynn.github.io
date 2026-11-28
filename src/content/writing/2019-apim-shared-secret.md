---
title: "Azure API Management 安全：用 Shared Secret 保护后端服务"
summary: "在 APIM 网关的 inbound policy 里注入共享密钥，后端校验后再放行，客户端无需任何改动。"
date: 2019-06-28
lang: zh
topic: azure
---

> 本文写于 2019 年，从旧博客迁移而来。示例中的密钥与标识均已脱敏。

>Azure API Management 网关与服务提供者直接可以通过多种方式来保证安全：
  - HTTP Basic
  - Mutual Certificate
  - Shared Secret
  - IP Filter
  - VNET/NSG

今天主要介绍 Shared Secret，通过在API Management Gateway inbound request 里设置一个shared secret，后台服务提供者来校验这个secret来防止非法的请求。 前端的客户端不需要做任何改动，通过Azure Portal 来完成设置。
  - 在 API Management -> Named value 增加两个properties

  
|  Display Name   | Values  |
|  ----  | ----  |
| SSHeaderName  | apiss |
| SSHeaderValue  | ***** |

- 在对应的API inbound request policy 中增加以下设置

```xml
<set-header name="{{SSHeaderName}}" exists-action="override">
    <value>{{SSHeaderValue}}</value>
</set-header>
```

- 通过Developer Portal 追踪Request可以看到之前设置的Header 已经添加进去了

```json
"headers": [
            {
                "name": "Host",
                "value": "conferenceapi.azurewebsites.net"
            },
            {
                "name": "apiss",
                "value": "<redacted>"
            },
            {
                "name": "Ocp-Apim-Subscription-Key",
                "value": "<redacted>"
            },
            {
                "name": "Request-Id",
                "value": "|<request-id>."
            },
            {
                "name": "Request-Context",
                "value": "appId=cid-v1:<redacted>"
            },
            {
                "name": "X-Forwarded-For",
                "value": "<client-ip>"
            }
        ]
```
